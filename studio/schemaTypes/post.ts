import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Article Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Featured Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{type: 'reference', to: {type: 'category'}}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'readTime',
      title: 'Read Time (e.g. "5 min read")',
      type: 'string',
    }),
    defineField({
      name: 'excerpt',
      title: 'Short Excerpt (1-2 sentences for card preview)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'takeaway',
      title: 'Key Takeaway (Summary callout box)',
      type: 'string',
    }),
    defineField({
      name: 'proTip',
      title: 'Right Sidebar Pro Tip',
      description: 'Highlighted tip shown in the right sidebar Pro Tip card.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'sidebarImage',
      title: 'Right Sidebar Media Image (Optional)',
      description: 'Optional secondary photo shown in the right sidebar media card.',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'sidebarCaption',
      title: 'Right Sidebar Media Caption',
      type: 'string',
    }),
    defineField({
      name: 'ctaKicker',
      title: 'Pre-Footer CTA Kicker (Optional)',
      description: 'Defaults to "READY FOR YOUR NEW HAIR?"',
      type: 'string',
    }),
    defineField({
      name: 'ctaTitle',
      title: 'Pre-Footer CTA Title (Optional)',
      description: 'Defaults to "Let\'s create a look that feels like you."',
      type: 'string',
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: {type: 'author'},
    }),
    defineField({
      name: 'body',
      title: 'Article Content / Body',
      type: 'blockContent',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {author} = selection
      return {...selection, subtitle: author && `by ${author}`}
    },
  },
})
