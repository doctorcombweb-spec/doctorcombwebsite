import {getCliClient} from 'sanity/cli'
import fs from 'fs'
import path from 'path'

const client = getCliClient({apiVersion: '2023-05-03'})

// Read BASE_ARTICLES from scripts/generate-blogs.js
const generateBlogsPath = path.resolve(process.cwd(), '../scripts/generate-blogs.js')
const fileContent = fs.readFileSync(generateBlogsPath, 'utf8')

const match = fileContent.match(/const BASE_ARTICLES = (\[[\s\S]*?\n\]);/)
if (!match) {
  console.error('Could not find BASE_ARTICLES in generate-blogs.js')
  process.exit(1)
}

const BASE_ARTICLES = eval(match[1])
console.log(`Found ${BASE_ARTICLES.length} base articles to sync into Sanity...`)

function decodeEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&rarr;/g, '→')
    .replace(/&nbsp;/g, ' ')
}

function parseInlineSpans(innerHtml, keyPrefix) {
  const spans = []
  const markDefs = []
  let spanIdx = 1
  let linkIdx = 1

  // Replace <br> with space/newline
  const normalized = innerHtml.replace(/<br\s*\/?>/gi, ' ')

  // Tokenize inline tags: <a>, <strong>, <em>
  const tokenRegex = /(<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>|<strong>([\s\S]*?)<\/strong>|<em>([\s\S]*?)<\/em>)/gi
  let lastIndex = 0
  let m

  while ((m = tokenRegex.exec(normalized)) !== null) {
    if (m.index > lastIndex) {
      const plain = decodeEntities(normalized.slice(lastIndex, m.index).replace(/<[^>]+>/g, ''))
      if (plain) {
        spans.push({_type: 'span', _key: `${keyPrefix}_s${spanIdx++}`, text: plain, marks: []})
      }
    }

    if (m[2] !== undefined) {
      // <a> link
      const href = m[2].startsWith('http') ? m[2] : `https://doctorcombwebsite.vercel.app/${m[2].replace(/^\//, '')}`
      const linkKey = `${keyPrefix}_lnk${linkIdx++}`
      markDefs.push({_type: 'link', _key: linkKey, href})
      const linkText = decodeEntities(m[3].replace(/<[^>]+>/g, ''))
      if (linkText) {
        spans.push({_type: 'span', _key: `${keyPrefix}_s${spanIdx++}`, text: linkText, marks: [linkKey]})
      }
    } else if (m[4] !== undefined) {
      // <strong>
      const strongText = decodeEntities(m[4].replace(/<[^>]+>/g, ''))
      if (strongText) {
        spans.push({_type: 'span', _key: `${keyPrefix}_s${spanIdx++}`, text: strongText, marks: ['strong']})
      }
    } else if (m[5] !== undefined) {
      // <em>
      const emText = decodeEntities(m[5].replace(/<[^>]+>/g, ''))
      if (emText) {
        spans.push({_type: 'span', _key: `${keyPrefix}_s${spanIdx++}`, text: emText, marks: ['em']})
      }
    }

    lastIndex = tokenRegex.lastIndex
  }

  if (lastIndex < normalized.length) {
    const tail = decodeEntities(normalized.slice(lastIndex).replace(/<[^>]+>/g, ''))
    if (tail) {
      spans.push({_type: 'span', _key: `${keyPrefix}_s${spanIdx++}`, text: tail, marks: []})
    }
  }

  if (spans.length === 0) {
    const fallback = decodeEntities(normalized.replace(/<[^>]+>/g, '')).trim()
    if (fallback) spans.push({_type: 'span', _key: `${keyPrefix}_s1`, text: fallback, marks: []})
  }

  return {spans, markDefs}
}

function htmlToBlocks(html) {
  const blocks = []
  const cleanHtml = html.replace(/\r/g, '').trim()
  let keyIndex = 1

  // Match top-level structural blocks in document order
  const blockRegex = /(<div class="guide-pullquote">[\s\S]*?<\/div>|<div class="guide-table-wrap">[\s\S]*?<\/div>|<ol>[\s\S]*?<\/ol>|<ul>[\s\S]*?<\/ul>|<h2>[\s\S]*?<\/h2>|<h3>[\s\S]*?<\/h3>|<p>[\s\S]*?<\/p>)/gi
  let m

  while ((m = blockRegex.exec(cleanHtml)) !== null) {
    const chunk = m[1]
    const k = `b_${Date.now()}_${keyIndex++}`

    if (chunk.startsWith('<div class="guide-pullquote">')) {
      const qMatch = chunk.match(/<p class="guide-quote-text">([\s\S]*?)<\/p>/i)
      const aMatch = chunk.match(/<span class="guide-quote-attribution">([\s\S]*?)<\/span>/i)
      if (qMatch) {
        blocks.push({
          _type: 'pullQuote',
          _key: k,
          quote: decodeEntities(qMatch[1].replace(/<[^>]+>/g, '')).trim(),
          attribution: aMatch ? decodeEntities(aMatch[1].replace(/<[^>]+>/g, '')).trim() : 'DOCTOR COMB'
        })
      }
    } else if (chunk.startsWith('<div class="guide-table-wrap">')) {
      const thMatches = [...chunk.matchAll(/<th>([\s\S]*?)<\/th>/gi)].map(x => decodeEntities(x[1].replace(/<[^>]+>/g, '')).trim())
      const tbodyMatch = chunk.match(/<tbody>([\s\S]*?)<\/tbody>/i)
      const rows = []
      if (tbodyMatch) {
        const trMatches = [...tbodyMatch[1].matchAll(/<tr>([\s\S]*?)<\/tr>/gi)]
        trMatches.forEach((tr, rIdx) => {
          const cells = [...tr[1].matchAll(/<td>([\s\S]*?)<\/td>/gi)].map(td => decodeEntities(td[1].replace(/<[^>]+>/g, '')).trim())
          if (cells.length > 0) {
            rows.push({_type: 'tableRow', _key: `${k}_r${rIdx}`, cells})
          }
        })
      }
      if (thMatches.length >= 2) {
        blocks.push({
          _type: 'comparisonTable',
          _key: k,
          headers: thMatches,
          rows
        })
      }
    } else if (chunk.startsWith('<ol>') || chunk.startsWith('<ul>')) {
      const listType = chunk.startsWith('<ol>') ? 'number' : 'bullet'
      const liMatches = [...chunk.matchAll(/<li>([\s\S]*?)<\/li>/gi)]
      liMatches.forEach((li, lIdx) => {
        const lk = `${k}_li${lIdx}`
        const {spans, markDefs} = parseInlineSpans(li[1], lk)
        if (spans.length > 0) {
          blocks.push({
            _type: 'block',
            _key: lk,
            style: 'normal',
            listItem: listType,
            level: 1,
            markDefs,
            children: spans
          })
        }
      })
    } else {
      const tagMatch = chunk.match(/^<(h2|h3|p)>([\s\S]*?)<\/\1>$/i)
      if (tagMatch) {
        const style = tagMatch[1].toLowerCase() === 'p' ? 'normal' : tagMatch[1].toLowerCase()
        const {spans, markDefs} = parseInlineSpans(tagMatch[2], k)
        if (spans.length > 0) {
          blocks.push({
            _type: 'block',
            _key: k,
            style,
            markDefs,
            children: spans
          })
        }
      }
    }
  }

  return blocks
}

async function runImport() {
  try {
    console.log('Ensuring authors exist & are up-to-date in Sanity...')
    const author1 = await client.createOrReplace({
      _id: 'author-amit-kapoor',
      _type: 'author',
      name: 'Amit Kapoor',
      role: 'Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi',
      bio: 'Over 12 years of clinical hair system styling, personalized custom cutting, and undetectable hairline reconstruction.'
    })

    const author2 = await client.createOrReplace({
      _id: 'author-meera-sharma',
      _type: 'author',
      name: 'Dr. Meera Sharma',
      role: 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
      bio: 'Trichology consultant specializing in non-surgical hair replacement protocols, scalp health, and hair restoration care.'
    })

    const author3 = await client.createOrReplace({
      _id: 'author-rohan-sethi',
      _type: 'author',
      name: 'Rohan Sethi',
      role: 'Client Consultant & Lifestyle Specialist • Doctor Comb Nirman Vihar, Delhi',
      bio: 'Advises active clients, athletes, and first-time wearers on waterproof hair bonding, gym care, and daily maintenance.'
    })

    console.log('Ensuring categories exist in Sanity...')
    const categoriesMap = {}
    const distinctCategories = [...new Set(BASE_ARTICLES.map(a => a.category))]

    for (const catName of distinctCategories) {
      const catSlug = catName.toLowerCase().replace(/[^a-z0-9]/g, '-')
      const doc = await client.createIfNotExists({
        _id: `category-${catSlug}`,
        _type: 'category',
        title: catName,
        description: `Expert articles covering ${catName.toLowerCase()} by Doctor Comb.`
      })
      categoriesMap[catName] = doc._id
    }

    const assetsDir = path.resolve(process.cwd(), '../public')

    console.log('Syncing all 12 SEO-optimized articles into Sanity...')
    for (const article of BASE_ARTICLES) {
      const postDocId = `post-${article.slug}`
      let authorRefId = author1._id
      if (article.author && article.author.includes('Meera')) authorRefId = author2._id
      else if (article.author && article.author.includes('Rohan')) authorRefId = author3._id

      const catRefId = categoriesMap[article.category]

      let imageAssetRef = null
      if (article.img && !article.img.startsWith('http')) {
        const fullImgPath = path.join(assetsDir, article.img)
        if (fs.existsSync(fullImgPath)) {
          try {
            const asset = await client.assets.upload('image', fs.createReadStream(fullImgPath), {
              filename: path.basename(fullImgPath)
            })
            imageAssetRef = {
              _type: 'image',
              asset: {_type: 'reference', _ref: asset._id}
            }
          } catch (imgErr) {
            console.warn(`Could not upload mainImage for ${article.slug}:`, imgErr.message)
          }
        }
      }

      let sidebarAssetRef = null
      if (article.sidebarImg && !article.sidebarImg.startsWith('http')) {
        const fullSidePath = path.join(assetsDir, article.sidebarImg)
        if (fs.existsSync(fullSidePath)) {
          try {
            const asset = await client.assets.upload('image', fs.createReadStream(fullSidePath), {
              filename: path.basename(fullSidePath)
            })
            sidebarAssetRef = {
              _type: 'image',
              asset: {_type: 'reference', _ref: asset._id}
            }
          } catch (imgErr) {
            console.warn(`Could not upload sidebarImage for ${article.slug}:`, imgErr.message)
          }
        }
      }

      const postDoc = {
        _id: postDocId,
        _type: 'post',
        title: article.title,
        slug: {
          _type: 'slug',
          current: article.slug
        },
        publishedAt: article.isoDate || new Date().toISOString(),
        readTime: article.readTime,
        excerpt: article.excerpt,
        takeaway: article.takeaway,
        proTip: article.proTip || '',
        sidebarCaption: article.sidebarCaption || '',
        author: {
          _type: 'reference',
          _ref: authorRefId
        },
        categories: catRefId ? [{
          _type: 'reference',
          _key: `cat_${Date.now()}`,
          _ref: catRefId
        }] : [],
        body: htmlToBlocks(article.content)
      }

      if (imageAssetRef) postDoc.mainImage = imageAssetRef
      if (sidebarAssetRef) postDoc.sidebarImage = sidebarAssetRef

      const created = await client.createOrReplace(postDoc)
      console.log(`✓ Synced post into Sanity: "${created.title}" (${postDoc.body.length} blocks)`)
    }

    console.log('\n🎉 ALL 12 SEO-OPTIMIZED ARTICLES SUCCESSFULLY SYNCED INTO SANITY!')
  } catch (err) {
    console.error('Error during Sanity import:', err)
    process.exit(1)
  }
}

runImport()
