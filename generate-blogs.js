const fs = require('fs');
const path = require('path');
const https = require('https');

const SANITY_CONFIG = {
  projectId: 'x7c5k7yy',
  dataset: 'production',
  apiVersion: '2023-05-03',
  siteUrl: 'https://doctorcombwebsite.vercel.app'
};

// Built-in Curated Articles (High-Value SEO & Fallbacks)
const BASE_ARTICLES = [
  {
    slug: 'hair-bonding-vs-hair-taping',
    title: 'Hair Bonding vs Hair Taping',
    category: 'HAIR SOLUTIONS',
    date: 'Oct 2026',
    readTime: '5 min read',
    img: 'assets/images/blog_card_1.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Patch Specialist • Delhi NCR',
    authorAvatar: 'AK',
    excerpt: 'Understand the key differences, benefits and which option may be better for you.',
    takeaway: 'Hair bonding uses medical liquid adhesives for 4-6 weeks of uninterrupted security, whereas hair taping uses gentle hypoallergenic double-sided strips lasting 2-4 weeks, ideal for simple at-home removal and sensitive scalps.',
    proTip: 'In humid Delhi summers, pairing a breathable French lace front with perimeter medical tape and a thin liquid seal at the hairline gives you the best of both worlds.',
    sidebarImg: 'assets/images/service_bonding.jpg',
    sidebarCaption: 'Precision perimeter bonding and tape alignment ensure an undetectable hairline in any light.',
    content: `
      <h2>The Core Difference: Liquid Bond vs Adhesive Tape</h2>
      <p>When selecting a non-surgical hair replacement system, attachment method is everything. Both bonding and taping provide an undetectable, secure hold, but they cater to very different daily routines and scalp types.</p>

      <div class="guide-pullquote">
        <span class="guide-quote-icon">&ldquo;</span>
        <p class="guide-quote-text">The best attachment method isn't about strength alone — it's about matching your scalp chemistry, sweat levels, and maintenance schedule.</p>
        <span class="guide-quote-attribution">DOCTOR COMB</span>
      </div>

      <h2>Quick Comparison: Bonding vs Taping</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>FEATURE</th>
              <th>HAIR BONDING</th>
              <th>HAIR TAPING</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hold Duration</strong></td>
              <td>4 to 6 weeks</td>
              <td>2 to 4 weeks</td>
            </tr>
            <tr>
              <td><strong>Water &amp; Sweat</strong></td>
              <td>100% waterproof</td>
              <td>Sweat &amp; shower resistant</td>
            </tr>
            <tr>
              <td><strong>Home Removal</strong></td>
              <td>Salon visit recommended</td>
              <td>Easy 2-minute DIY release</td>
            </tr>
            <tr>
              <td><strong>Ideal For</strong></td>
              <td>Gym, swimming, active lifestyle</td>
              <td>Sensitive scalps, first-time wearers</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <h2>1. Hair Bonding (Medical Liquid Acrylics & Silicones)</h2>
      <p>In hair bonding, a medical-grade liquid adhesive (such as Ghost Bond or Ultra Hold) is applied evenly along the shaved perimeter or scalp area. Once cured transparent, the lace or poly base is locked down firmly.</p>
      <ul>
        <li><strong>Lifespan of Hold:</strong> 4 to 6 weeks before requiring service.</li>
        <li><strong>Best For:</strong> High-energy active individuals, gym-goers, swimmers, and heavy sweaters in Delhi's summer heat.</li>
        <li><strong>Feel:</strong> Feels like a permanent part of your scalp with zero perimeter movement.</li>
      </ul>

      <h2>2. Hair Taping (Medical Double-Sided Strips)</h2>
      <p>Taping uses pre-cut contoured hypoallergenic tape rolls (such as Walker No-Shine or Supertape) placed around the perimeter base borders.</p>
      <ul>
        <li><strong>Lifespan of Hold:</strong> 2 to 4 weeks.</li>
        <li><strong>Best For:</strong> First-time wearers, clients with sensitive scalps, and individuals who want the option of easy home maintenance.</li>
        <li><strong>Ease of Removal:</strong> Releases in under 2 minutes with medical citrus solvent without sticky residue.</li>
      </ul>

      <h2>Which One Should You Choose?</h2>
      <p>If you prefer visiting our salon once a month for a full luxury wash and re-fitting, <strong>Hair Bonding</strong> is your gold standard. If you want maximum breathability and lower maintenance overhead, <strong>Hair Taping</strong> is unbeatable.</p>
    `
  },
  {
    slug: 'how-to-care-for-your-hair-system',
    title: 'How to Care for Your Hair System',
    category: 'CARE TIPS',
    date: 'Oct 2026',
    readTime: '4 min read',
    img: 'assets/images/blog_card_2.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar',
    authorAvatar: 'Dr',
    excerpt: 'Simple daily and weekly care tips to keep your hair system clean, natural and long lasting.',
    takeaway: 'With cool or lukewarm water, sulfate-free moisturizing cleansers, and downward gliding motions, your hair system will retain its softness, shine, and knot strength for 10 to 14 months.',
    proTip: 'Never brush your hair system while it is soaking wet. Pat dry with a microfiber towel, apply a pea-sized drop of argan leave-in serum, and detangle gently from ends to roots.',
    sidebarImg: 'assets/images/blog_styling_care.jpg',
    sidebarCaption: 'Gentle downward washing and sulfate-free hydration keep 100% Remy human hair soft for months.',
    content: `
      <h2>The Golden Rules of Hair System Longevity</h2>
      <p>Unlike natural hair attached to sebaceous glands, hair replacement systems do not receive natural scalp sebum. This means you must nourish the 100% human hair cuticles externally with the right products and techniques.</p>

      <h2>1. The Correct Washing Technique</h2>
      <ul>
        <li><strong>Always Use Lukewarm or Cool Water:</strong> Hot water can soften the acrylic bonding polymer and loosen delicate lace hand-tied knots.</li>
        <li><strong>Never Scrub in Circles:</strong> Apply sulfate-free shampoo to wet palms and gently smooth downward from crown to ends. Circular rubbing causes tangling.</li>
        <li><strong>Deep Condition the Mid-Lengths:</strong> Keep heavy conditioner 0.5 inches away from the base mesh to prevent loosening the knot adhesives.</li>
      </ul>

      <h2>2. Daily Detangling & Brushing</h2>
      <p>Always use a wide-tooth comb or loop brush specifically engineered for hair systems. Start combing gently from the tips and work your way up toward the roots while supporting the hair base with your free hand.</p>

      <h2>3. Night Care & Silk Pillowcases</h2>
      <p>Cotton pillowcases create friction that can cause static and split ends. Switching to a mulberry silk or satin pillowcase preserves cuticle moisture and keeps the hairline intact through the night.</p>
    `
  },
  {
    slug: 'choosing-the-right-hair-replacement-method',
    title: 'Choosing the Right Hair Replacement Method',
    category: 'GUIDES',
    date: 'Sep 2026',
    readTime: '6 min read',
    img: 'assets/images/blog_card_3.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Patch Specialist • Delhi NCR',
    authorAvatar: 'AK',
    excerpt: 'A practical guide to help you choose the best method based on your lifestyle and needs.',
    takeaway: 'Choose Hair Clipping if you want night-time removal, Hair Bonding for 100% security during sports and swimming, Hair Taping for sensitive scalps, and Hair Weaving for zero chemicals on your head.',
    proTip: 'Bring a photo of your preferred hairstyle to your consultation — our stylists match the hair density, wave pattern, and attachment method to that exact look.',
    sidebarImg: 'assets/images/clinic_interior.jpg',
    sidebarCaption: 'Private VIP consultation suites at Doctor Comb Nirman Vihar for 1-on-1 method matching.',
    content: `
      <h2>Finding Your Perfect Match</h2>
      <p>No two hair loss patterns or lifestyles are identical. Whether you are a corporate executive in Gurgaon, a fitness trainer in South Delhi, or an active college student, here is the clear roadmap to picking your fixing method.</p>

      <h2>Comparison of the 4 Main Fixing Methods</h2>
      <ul>
        <li><strong>Hair Bonding:</strong> Best for full-time active wearers. Zero movement, completely waterproof, lasts 4-6 weeks between services.</li>
        <li><strong>Hair Clipping:</strong> Best for clients who don't want to shave their bald spot or want to remove their system before sleeping. Uses silicone-padded micro-clips that snap onto existing hair.</li>
        <li><strong>Hair Taping:</strong> Best for clients wanting DIY maintenance at home. Strong hold for 2-3 weeks, hypoallergenic, and clean peeling.</li>
        <li><strong>Hair Weaving:</strong> Completely chemical-free and tape-free. The system base is woven directly into a micro-braid track of your existing perimeter hair.</li>
      </ul>

      <h2>Consultation is Crucial</h2>
      <p>During your free private consultation at our Nirman Vihar clinic, we evaluate your scalp oiliness, workout frequency, and natural hair density to recommend the ideal combination of base and fixing method.</p>
    `
  },
  {
    slug: 'how-often-does-a-hair-patch-need-maintenance',
    title: 'How Often Does a Hair Patch Need Maintenance?',
    category: 'CARE TIPS',
    date: 'Sep 2026',
    readTime: '4 min read',
    img: 'assets/images/blog_card_4.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar',
    authorAvatar: 'Dr',
    excerpt: 'Find out how often you should service your hair system and what it involves.',
    takeaway: 'Hair systems require servicing every 3 to 4 weeks. In a 45-minute clinic session, the base is sanitized and refreshed, your biological hair underneath is trimmed, and new medical bonding is applied.',
    content: `
      <h2>Why Regular Servicing Matters</h2>
      <p>Even though hair systems do not grow, your biological hair underneath continues its natural growth cycle of roughly half an inch per month. Over 3 to 4 weeks, this natural growth, combined with sweat and daily washes, gently loosens perimeter adhesives.</p>

      <h2>What Happens During a 45-Minute Maintenance Session?</h2>
      <ul>
        <li><strong>Gentle System Detachment:</strong> Safe release sprays dissolve the perimeter bond painlessly without pulling a single strand of hair.</li>
        <li><strong>Scalp Cleansing & Exfoliation:</strong> Your scalp is thoroughly shampooed, exfoliated, and massaged with botanical tonics to prevent dandruff and itchiness.</li>
        <li><strong>Natural Hair Grooming:</strong> Your side and back biological hair is neatly trimmed and blended to match your desired fade or sideburn length.</li>
        <li><strong>Base Deep Sanitization:</strong> The base mesh is deep-cleansed, adhesive residue is removed, and hair strands receive a keratin conditioning treatment.</li>
        <li><strong>Fresh Re-Attachment & Styling:</strong> New medical adhesive or tapes are applied, precision-aligned to your natural front hairline, and styled to perfection.</li>
      </ul>
    `
  },
  {
    slug: 'can-you-remove-a-hair-system',
    title: 'Can You Remove a Hair System?',
    category: 'HAIR SOLUTIONS',
    date: 'Aug 2026',
    readTime: '5 min read',
    img: 'assets/images/blog_card_5.jpg',
    author: 'Rohan Sethi',
    authorRole: 'Client Consultant • Doctor Comb',
    authorAvatar: 'RS',
    excerpt: 'Yes, a hair system can be removed. Here\'s how the process works and what to keep in mind.',
    takeaway: 'Yes! A hair system can be safely removed anytime in under 60 seconds with medical adhesive release solvents. It causes zero scalp pain and zero damage to existing hair follicles.',
    content: `
      <h2>Zero Commitment, 100% Reversibility</h2>
      <p>One of the greatest advantages of non-surgical hair replacement over surgical hair transplants is complete reversibility. If you ever want to change your style, remove it for a few days, or take a break, you can do so instantly with zero scarring.</p>

      <h2>The Safe Removal Process</h2>
      <ul>
        <li><strong>Step 1 - Apply Release Solvent:</strong> Spray medical citrus solvent (like C-22 or Pure solvent) along the perimeter hairline and let it penetrate for 60 seconds.</li>
        <li><strong>Step 2 - Lift Gently From Back to Front:</strong> Using fingertip pads (never fingernails), gently roll back the base from the crown forward. The adhesive will release smoothly like tape off glass.</li>
        <li><strong>Step 3 - Cleanse Residue:</strong> Wipe any residual adhesive from the scalp with a soft cotton pad and wash with balancing clarifying shampoo.</li>
      </ul>

      <h2>What NOT to Do</h2>
      <p>Never yank or pull a system off without applying release solvent, as dry pulling can stretch poly skin bases or rip delicate Swiss lace meshes.</p>
    `
  },
  {
    slug: 'what-to-ask-before-getting-a-hair-patch',
    title: 'What to Ask Before Getting a Hair Patch',
    category: 'GUIDES',
    date: 'Aug 2026',
    readTime: '6 min read',
    img: 'assets/images/blog_card_6.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar',
    authorAvatar: 'Dr',
    excerpt: 'The most important questions to ask so you can make an informed and confident decision.',
    takeaway: 'Before investing in a hair system, ask 5 essential questions: Is the hair 100% Remy Human Hair? What is the base breathability? Are consultations private? What are the recurring service charges? And is there a trial guarantee?',
    content: `
      <h2>Be an Informed Buyer in Delhi NCR</h2>
      <p>With hundreds of roadside salons advertising hair patches at unrealistic prices, asking the right technical questions protects you from synthetic fiber traps and poor hairline knotting.</p>

      <h2>The 5 Vital Questions to Ask Any Clinic</h2>
      <ul>
        <li><strong>1. Is the hair 100% Remy Virgin Human Hair?</strong> Cheap salons often blend 30-50% synthetic fiber that turns brittle and shiny after two washes. Always demand 100% human cuticle-aligned Remy hair.</li>
        <li><strong>2. Which Base Material Suits Indian Climates?</strong> In Delhi's 45°C summers, French Lace or Silk Base provides vital scalp ventilation, whereas standard thick poly bases can trap perspiration.</li>
        <li><strong>3. Does the Front Hairline Feature Bleached Knots?</strong> Bleached single-knot front hairlines mimic hairs growing directly out of your scalp pores under bright sunlight and HD cameras.</li>
        <li><strong>4. Do You Provide 100% Private Cabins?</strong> Privacy is paramount. Ensure your measurements, fitting, and haircut occur in a dedicated, soundproof private room.</li>
        <li><strong>5. What Are the Exact Monthly Service Costs?</strong> Clarify maintenance fees upfront. At Doctor Comb, routine 4-week servicing is transparent with zero hidden costs.</li>
      </ul>
    `
  },
  {
    slug: 'hair-patch-delhi-guide',
    title: 'Non-Surgical Hair Patch in Delhi: Complete 2026 Price, Types & Clinic Guide',
    category: 'Buying Guide',
    date: 'Oct 2026',
    readTime: '5 min read',
    img: 'assets/images/blog_consultation.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar',
    authorAvatar: 'Dr',
    excerpt: 'Looking for a natural hair patch in Delhi NCR? Learn about French lace, monofilament, and ultra-thin skin systems, what prices to expect, and how to avoid fake synthetic hair.',
    takeaway: 'Non-surgical hair systems give you instant, full-density natural hair in just 45 minutes without surgery, scars, or downtime. In Delhi NCR, prices range from ₹12,000 to ₹35,000 depending on base type and 100% human hair quality.',
    content: `
      <h2>Why Hair Patching is Booming in Delhi NCR</h2>
      <p>Over the last 5 years, non-surgical hair replacement (commonly called hair patching or hair systems) has surpassed traditional surgical transplants in popularity across Delhi, Gurgaon, and Noida. The reasons are clear: instant 100% density, zero medical surgery risks, and zero recovery downtime.</p>
    `
  },
  {
    slug: 'daily-styling-care',
    title: 'Daily Styling & Washing Your Hair System: Pro Tips for Indian Climate',
    category: 'Care & Styling',
    date: 'Sep 2026',
    readTime: '4 min read',
    img: 'assets/images/blog_styling_care.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Patch Specialist • Delhi NCR',
    authorAvatar: 'AK',
    excerpt: 'How to manage humidity, sweat, pollution, and helmet wear in Delhi NCR. Discover the right sulfate-free shampoos, leave-in serums, and brushing techniques to extend system lifespan.',
    takeaway: 'With a proper sulfate-free shampoo routine, daily leave-in hydration, and wide-tooth combing, your hair system will remain soft, shiny, and tangle-free for 8 to 14 months in Indian weather conditions.',
    content: `
      <h2>The 3 Golden Rules for Washing in Delhi Weather</h2>
      <p>Delhi's hard water and dust can strip moisture from human hair systems if you don't follow the right technique.</p>
    `
  },
  {
    slug: 'gym-swim-lifestyle',
    title: 'Can You Gym, Swim & Ride Bikes with a Hair Patch? The Honest Truth',
    category: 'Active Lifestyle',
    date: 'Sep 2026',
    readTime: '6 min read',
    img: 'assets/images/blog_lifestyle.jpg',
    author: 'Rohan Sethi',
    authorRole: 'Fitness Coach & Aura Client',
    authorAvatar: 'RS',
    excerpt: 'Worried about intense workouts or swimming pools? We break down medical-grade water-resistant bonding tapes, scalp breathability, and helmet safety with zero fear of lifting.',
    takeaway: 'Yes! Medical-grade waterproof bonding tapes (like Walker Ultra Hold) withstand heavy sweat, swimming pool chlorine, and tight helmet friction without any risk of lifting or detachment.',
    content: `
      <h2>Sweat, Humidity & Intensive Workouts</h2>
      <p>A common fear among young people is: "What happens when I sweat at the gym or play cricket?" The answer is simple: modern breathable lace bases let scalp perspiration evaporate naturally.</p>
    `
  },
  {
    slug: 'patch-vs-transplant',
    title: 'Hair Patch vs Hair Transplant in India: Which Delivers Instant Natural Volume?',
    category: 'Comparison',
    date: 'Aug 2026',
    readTime: '7 min read',
    img: 'assets/images/blog_hero.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar',
    authorAvatar: 'Dr',
    excerpt: 'Comparing surgical risks, donor area limitations, painful healing times, total costs, and final hair density between non-surgical human hair patching and FUE surgery.',
    takeaway: 'Hair transplants require painful surgery, a healthy donor area, and 9-12 months of waiting with unpredictable density. A hair patch delivers guaranteed, high-density natural volume in 45 minutes with zero surgical risks.',
    proTip: 'If you have Grade 4+ baldness or a weak donor area at the back of your head, a custom non-surgical hair system achieves 2x–3x higher visual density than a transplant.',
    sidebarImg: 'assets/images/before_after.jpg',
    sidebarCaption: 'Instant, high-density transformation in a single 45-minute non-surgical session.',
    content: `
      <h2>The Surgical Reality of Hair Transplants (FUE/FUT)</h2>
      <p>While hair transplants are a permanent surgical option for minor receding hairlines, they have severe limitations for advanced baldness. Results depend entirely on your donor hair density and take 9 to 12 months to grow in.</p>

      <h2>Side-by-Side Comparison: Hair Patch vs Hair Transplant</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>FACTOR</th>
              <th>HAIR PATCH (NON-SURGICAL)</th>
              <th>HAIR TRANSPLANT (FUE/FUT)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Time to Results</strong></td>
              <td>45 minutes (Instant)</td>
              <td>9 to 12 months</td>
            </tr>
            <tr>
              <td><strong>Pain &amp; Scars</strong></td>
              <td>Zero pain, zero scars</td>
              <td>Local anesthesia, donor scarring</td>
            </tr>
            <tr>
              <td><strong>Density Guarantee</strong></td>
              <td>100% customizable full density</td>
              <td>Limited by donor follicles</td>
            </tr>
            <tr>
              <td><strong>Reversibility</strong></td>
              <td>100% reversible anytime</td>
              <td>Permanent &amp; irreversible</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Why Most Delhi Clients Choose Non-Surgical Systems</h2>
      <p>With zero downtime, you can walk into Doctor Comb before a wedding, job interview, or family function and walk out the same hour with natural, breathable Remy human hair.</p>
    `
  },
  {
    slug: 'base-materials-guide',
    title: 'French Lace vs Mirage Skin vs Silk Base: Which Base Suits Indian Skin Tones?',
    category: 'Buying Guide',
    date: 'Aug 2026',
    readTime: '5 min read',
    img: 'assets/images/product_lace.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Patch Specialist • Delhi NCR',
    authorAvatar: 'AK',
    excerpt: 'Understanding base textures, knotting techniques, perimeter breathability, and which base matches warm Indian undertones for an invisible front hairline under bright lights.',
    takeaway: 'French lace is best for maximum breathability in hot summers; Mirage Skin is best for slicked-back hairlines; Silk Base is best for multi-directional parting and thick crown coverage.',
    proTip: 'For Indian skin tones, a bleached-knot Swiss or French lace front combined with a durable poly perimeter gives both an invisible hairline and easy tape cleanup.',
    sidebarImg: 'assets/images/product_lace.jpg',
    sidebarCaption: 'Ultra-breathable French Lace and Mirage Skin bases tailored to warm Indian scalp undertones.',
    content: `
      <h2>Matching Base Materials to Your Daily Routine</h2>
      <p>Selecting the right base depends on your hairline preference, scalp sensitivity, and lifestyle. Every base material balances realism, breathability, and durability differently.</p>

      <h2>Base Material Comparison</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>BASE TYPE</th>
              <th>BREATHABILITY</th>
              <th>HAIRLINE REALISM</th>
              <th>IDEAL FOR</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>French Lace</strong></td>
              <td>Maximum airflow</td>
              <td>Natural bleached knots</td>
              <td>Hot summers, active gym wearers</td>
            </tr>
            <tr>
              <td><strong>Mirage (Thin Skin)</strong></td>
              <td>Low–Medium</td>
              <td>Ultra-invisible V-loop</td>
              <td>Slicked-back &amp; exposed hairlines</td>
            </tr>
            <tr>
              <td><strong>Silk Base</strong></td>
              <td>Medium</td>
              <td>Scalp-like parting</td>
              <td>Side/middle parts, higher density</td>
            </tr>
            <tr>
              <td><strong>Monofilament</strong></td>
              <td>High</td>
              <td>Natural crown</td>
              <td>Long-term durability (12+ mos)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    slug: 'undetectable-hairline',
    title: 'How to Make Your Hair System 100% Undetectable Under Sunlight & HD Cameras',
    category: 'Care & Styling',
    date: 'Jul 2026',
    readTime: '4 min read',
    img: 'assets/images/what_is_hair_patching.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar',
    authorAvatar: 'Dr',
    excerpt: 'Graduated front hairline density, bleached knots, custom texture blending, and matte adhesives: the 4 golden rules our master stylists use for wedding and television clients.',
    takeaway: 'Achieving an undetectable hairline relies on graduated density at the front rim, bleached micro-knots, and exact hair color undertone matching by an experienced stylist.',
    content: `
      <h2>The 4 Secrets of an Undetectable Hairline</h2>
      <p>At Doctor Comb, we have fitted systems for actors, models, and wedding grooms who are filmed in 4K cameras.</p>
    `
  }
];

function portableTextToHtml(blocks) {
  if (!blocks || !Array.isArray(blocks)) return '<p>Full story coming soon.</p>';
  let html = '';
  let listType = null;

  const closeList = () => {
    if (listType) {
      html += listType === 'number' ? '</ol>' : '</ul>';
      listType = null;
    }
  };

  blocks.forEach(block => {
    if (block._type === 'block') {
      const text = (block.children || []).map(child => {
        let content = child.text || '';
        if (child.marks && child.marks.includes('strong')) content = `<strong>${content}</strong>`;
        if (child.marks && child.marks.includes('em')) content = `<em>${content}</em>`;
        return content;
      }).join('');

      if (block.listItem) {
        const nextList = block.listItem === 'number' ? 'number' : 'bullet';
        if (listType !== nextList) {
          closeList();
          listType = nextList;
          html += nextList === 'number' ? '<ol>' : '<ul>';
        }
        html += `<li>${text}</li>`;
        return;
      }

      closeList();
      if (block.style === 'h2') html += `<h2>${text}</h2>`;
      else if (block.style === 'h3') html += `<h3>${text}</h3>`;
      else if (block.style === 'blockquote') {
        html += `<div class="guide-pullquote"><span class="guide-quote-icon">&ldquo;</span><p class="guide-quote-text">${text}</p><span class="guide-quote-attribution">DOCTOR COMB</span></div>`;
      } else {
        html += `<p>${text}</p>`;
      }
      return;
    }

    closeList();
    if (block._type === 'pullQuote' && block.quote) {
      html += `<div class="guide-pullquote"><span class="guide-quote-icon">&ldquo;</span><p class="guide-quote-text">${block.quote}</p><span class="guide-quote-attribution">${block.attribution || 'DOCTOR COMB'}</span></div>`;
    } else if (block._type === 'comparisonTable' && Array.isArray(block.headers)) {
      const ths = block.headers.map(h => `<th>${h}</th>`).join('');
      const trs = (block.rows || []).map(r => {
        const tds = (r.cells || []).map((c, idx) => idx === 0 ? `<td><strong>${c}</strong></td>` : `<td>${c}</td>`).join('');
        return `<tr>${tds}</tr>`;
      }).join('');
      html += `<div class="guide-table-wrap"><table class="guide-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    } else if (block._type === 'image' && block.url) {
      const caption = block.caption ? `<figcaption>${block.caption}</figcaption>` : '';
      html += `<figure class="guide-inline-figure"><img src="${block.url}" alt="${block.alt || ''}" loading="lazy">${caption}</figure>`;
    }
  });

  closeList();
  return html;
}

function extractTocAndInjectIds(contentHtml) {
  let index = 0;
  const tocItems = [];
  const processedHtml = (contentHtml || '').replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs, inner) => {
    index += 1;
    const idMatch = attrs.match(/id=["']([^"']+)["']/i);
    const id = idMatch ? idMatch[1] : `sec-${index}`;
    const cleanText = inner.replace(/<[^>]+>/g, '').trim();
    tocItems.push({ id, title: cleanText, num: String(index).padStart(2, '0') });
    if (idMatch) return match;
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });
  return { processedHtml, tocItems };
}

function fetchSanityPosts() {
  return new Promise((resolve) => {
    const query = encodeURIComponent(`*[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      "img": mainImage.asset->url,
      "category": coalesce(categories[0]->title, "Buying Guide"),
      "date": publishedAt,
      readTime,
      excerpt,
      takeaway,
      proTip,
      "sidebarImg": sidebarImage.asset->url,
      sidebarCaption,
      ctaKicker,
      ctaTitle,
      "author": coalesce(author->name, "Dr. Meera Sharma"),
      "authorRole": coalesce(author->role, "Chief Hair Specialist • Doctor Comb"),
      body[]{
        ...,
        _type == "image" => {
          ...,
          "url": asset->url
        }
      }
    }`);

    const url = `https://${SANITY_CONFIG.projectId}.api.sanity.io/v${SANITY_CONFIG.apiVersion}/data/query/${SANITY_CONFIG.dataset}?query=${query}`;

    https.get(url, (res) => {
      let rawData = '';
      res.on('data', (chunk) => { rawData += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(rawData);
          if (parsed && parsed.result && parsed.result.length > 0) {
            console.log(`✓ Retrieved ${parsed.result.length} live posts from Sanity CMS.`);
            resolve(parsed.result);
          } else {
            console.log('ℹ No custom posts in Sanity yet, using base curated articles.');
            resolve([]);
          }
        } catch (e) {
          console.warn('⚠ Could not parse Sanity API response, using base curated articles.');
          resolve([]);
        }
      });
    }).on('error', (err) => {
      console.warn('⚠ Network error fetching Sanity, using base curated articles:', err.message);
      resolve([]);
    });
  });
}

function renderHtmlTemplate(article, allArticles) {
  const pageTitle = `${article.title} | Doctor Comb Delhi`;
  const metaDesc = article.excerpt ? article.excerpt.replace(/"/g, '&quot;') : 'Expert hair system guide by Doctor Comb Delhi';
  const pageUrl = `${SANITY_CONFIG.siteUrl}/${article.slug}.html`;
  const imgUrl = article.img.startsWith('http') ? article.img : `${SANITY_CONFIG.siteUrl}/${article.img}`;

  // Find related articles (exclude current)
  const relatedArticles = allArticles
    .filter(a => a.slug !== article.slug)
    .slice(0, 3);

  const relatedCardsHtml = relatedArticles.map(rel => `
    <a href="${rel.slug}.html" class="guide-related-card" data-category="${(rel.category || '').toLowerCase().replace(/[^a-z0-9]/g, '')}">
      <div class="guide-related-thumb-wrap">
        <img src="${rel.img}" alt="${rel.title}" class="guide-related-thumb" loading="lazy" decoding="async">
      </div>
      <div class="guide-related-body">
        <div>
          <span class="guide-related-category">${rel.category}</span>
          <h4 class="guide-related-heading">${rel.title}</h4>
        </div>
        <div class="guide-related-footer">
          <span>${rel.readTime || '5 MIN READ'}</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    </a>
  `).join('');

  const { processedHtml, tocItems } = extractTocAndInjectIds(article.content);
  const tocLinksHtml = tocItems.map((item, idx) => `
    <a href="#${item.id}" class="guide-toc-link${idx === 0 ? ' active' : ''}" data-toc-target="${item.id}">
      <span class="guide-toc-num">${item.num}</span>
      <span>${item.title}</span>
    </a>
  `).join('');

  const sidebarMediaHtml = article.sidebarImg ? `
    <div class="guide-media-card" id="guideMediaCard">
      <div class="guide-media-img-wrap">
        <img src="${article.sidebarImg}" alt="${article.sidebarCaption || article.title}" class="guide-media-img" loading="lazy" decoding="async" />
      </div>
      ${article.sidebarCaption ? `<p class="guide-media-caption">${article.sidebarCaption}</p>` : ''}
    </div>
  ` : '';

  const proTipText = article.proTip || 'Always choose 100% Remy human hair with a breathable base matched to your scalp type and daily activity.';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageTitle}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${pageUrl}">

  <!-- OpenGraph / Social Meta Tags -->
  <meta property="og:type" content="article">
  <meta property="og:title" content="${pageTitle}">
  <meta property="og:description" content="${metaDesc}">
  <meta property="og:image" content="${imgUrl}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:site_name" content="Doctor Comb">

  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${pageTitle}">
  <meta name="twitter:description" content="${metaDesc}">
  <meta name="twitter:image" content="${imgUrl}">

  <!-- Structured Data JSON-LD (SEO) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "${article.title.replace(/"/g, '\\"')}",
    "description": "${metaDesc.replace(/"/g, '\\"')}",
    "image": "${imgUrl}",
    "author": {
      "@type": "Person",
      "name": "${article.author}"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Doctor Comb",
      "logo": {
        "@type": "ImageObject",
        "url": "${SANITY_CONFIG.siteUrl}/assets/images/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "${pageUrl}"
    }
  }
  </script>
  
  <!-- High Impact Typography -->
  <!-- Brand Favicons -->
  <link rel="icon" type="image/png" sizes="32x32" href="favicon.png">
  <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">

  <!-- Google Fonts: Manrope & Playfair Display -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600;1,700&display=swap" rel="stylesheet">
  
  <link rel="stylesheet" href="styles.css?v=mobile_v1">
</head>
<body>

  <!-- BIG CRISP NAVBAR -->
  <header class="navbar" id="navbar">
    <div class="container nav-container">
      <a href="index.html" class="nav-logo" aria-label="Doctor Comb">
        <div class="nav-logo-icon">
          <img src="assets/brand/Submark.png" alt="Doctor Comb Submark" class="nav-logo-submark">
        </div>
        <div class="nav-logo-text">
          <span class="nav-logo-title">DOCTOR COMB</span>
        </div>
      </a>

      <nav aria-label="Main Navigation">
        <ul class="nav-links">
          <li><a href="index.html" class="nav-link">Home</a></li>
          <li><a href="services.html" class="nav-link">Services</a></li>
          <li><a href="products.html" class="nav-link">Products</a></li>
          <li><a href="blogs.html" class="nav-link active">Blogs</a></li>
          <li><a href="contact.html" class="nav-link">Contact Us</a></li>
        </ul>
      </nav>

      <div class="nav-actions">
        <a href="tel:+919717114138" class="btn btn-outline btn-md" style="font-weight: 800;">
          <span>📞 +91 97171 14138</span>
        </a>

        <a href="https://wa.me/919717114138?text=Hello%20Doctor%20Comb%2C%20I%20have%20a%20question%20regarding%20hair%20patch%20systems" target="_blank" rel="noopener" class="btn btn-whatsapp btn-md">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.814 2.796.814 3.181 0 5.767-2.586 5.768-5.768zm7.398 5.766c0 4.079-3.32 7.399-7.399 7.399-1.24 0-2.433-.314-3.486-.889l-4.544 1.192 1.217-4.444c-.66-1.121-1.026-2.404-1.026-3.738 0-4.079 3.32-7.399 7.399-7.399 4.079 0 7.399 3.32 7.399 7.399z"/></svg>
          <span>WhatsApp</span>
        </a>

        <button class="mobile-menu-btn" id="mobileMenuToggle" aria-label="Toggle Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
        </button>
      </div>
    </div>

    <!-- Mobile Dropdown -->
    <div class="mobile-nav-panel" id="mobileNavPanel">
      <ul>
        <li><a href="index.html" class="mobile-link">Home</a></li>
        <li><a href="services.html" class="mobile-link">Services</a></li>
        <li><a href="products.html" class="mobile-link">Products</a></li>
        <li><a href="blogs.html" class="mobile-link active">Blogs</a></li>
        <li><a href="contact.html" class="mobile-link">Contact Us</a></li>
      </ul>
    </div>
  </header>

  <!-- INNER BLOG ARTICLE CONTAINER -->
  <main class="blog-post-page guide-enhanced">
    <div class="container">
      
      <!-- Breadcrumbs -->
      <nav class="blog-breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span>›</span>
        <a href="blogs.html">Blogs</a>
        <span>›</span>
        <span class="crumb-current">${article.title}</span>
      </nav>

      <!-- Article Header -->
      <header class="blog-post-header">
        <div class="blog-post-meta-row">
          <span class="blog-badge-tag">${article.category || 'Buying Guide'}</span>
          <span style="color: #7A6652; font-size: 0.88rem;">${article.date || 'Recent'}</span>
          <span style="color: #7A6652; font-size: 0.88rem;">• ${article.readTime || '5 min read'}</span>
          <span style="color: var(--brand-primary-ink); font-size: 0.88rem; font-weight: 700;">• Medical Review by Trichologist</span>
        </div>

        <h1 class="blog-post-title">
          ${article.title}
        </h1>
      </header>

      <!-- Featured Image Hero -->
      ${/blog_card_/.test(article.img) ? '' : `<div class="blog-featured-media">
        <img src="${article.img}" alt="${article.title}" class="blog-featured-img">
      </div>`}

      <!-- Main 3-Column Content Section -->
      <section class="guide-main-section" id="guideDetailMain">
        <div class="guide-main-grid">

          <!-- Column 1: Sticky Table of Contents & Question Card -->
          <aside class="guide-sidebar-left">
            ${tocItems.length ? `<div class="guide-toc-box" id="guideTocBox">
              <div class="guide-toc-header">IN THIS ARTICLE</div>
              <nav class="guide-toc-nav" id="guideTocNav" aria-label="Table of contents">
                ${tocLinksHtml}
              </nav>
            </div>` : ''}

            <div class="guide-sidebar-card">
              <div class="guide-sidebar-card-eyebrow">HAVE A QUESTION?</div>
              <p class="guide-sidebar-card-text">
                Talk to our non-surgical hair replacement experts in private.
              </p>
              <div class="guide-sidebar-card-actions">
                <a href="https://wa.me/919717114138?text=Hello%20Doctor%20Comb%2C%20I%20have%20a%20question%20regarding%20${encodeURIComponent(article.title)}" target="_blank" rel="noopener" class="guide-sidebar-card-btn">
                  <span>&rarr; Chat on WhatsApp</span>
                </a>
                <a href="contact.html" class="guide-sidebar-card-btn secondary">
                  <span>&rarr; Book Clinic Consultation</span>
                </a>
              </div>
            </div>
          </aside>

          <!-- Column 2: Main Editorial Content -->
          <article class="guide-content-center">

            <!-- Key Takeaway Box -->
            <div class="blog-takeaway-box">
              <h2>💡 KEY TAKEAWAY AT A GLANCE</h2>
              <p>
                ${article.takeaway || 'Non-surgical hair systems give you instant, full-density natural hair in just 45 minutes without surgery, scars, or downtime.'}
              </p>
            </div>

            <!-- Article Body Prose -->
            <div class="guide-prose">
              ${processedHtml}
            </div>

            <!-- Author Bio Card -->
            <div class="blog-author-bio-card">
              <div class="author-bio-avatar">${(article.authorAvatar || article.author || 'Dr').slice(0, 2)}</div>
              <div class="author-bio-text">
                <h3>${article.author || 'Dr. Meera Sharma'}</h3>
                <span class="bio-title">${article.authorRole || 'Chief Hair Specialist & Trichology Consultant'}</span>
                <p>
                  Over 12 years of clinical experience in non-surgical hair restoration and custom hairline design in Delhi NCR. Specializes in invisible micro-lace integration and natural scalp blending.
                </p>
              </div>
            </div>

          </article>

          <!-- Column 3: Right Sidebar Visual Media & Pro Tip -->
          <aside class="guide-sidebar-right">
            ${sidebarMediaHtml}

            <div class="guide-protip-card" id="guideProTipCard">
              <div class="guide-protip-header">
                <svg class="guide-protip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
                <span class="guide-protip-title">PRO TIP</span>
              </div>
              <p class="guide-protip-body">${proTipText}</p>
              <div class="guide-protip-dash" aria-hidden="true"></div>
            </div>
          </aside>

        </div>
      </section>

    </div>

    <!-- Related Articles 3-Card Showcase -->
    <section class="guide-related-section" aria-label="Related Articles">
      <div class="container">
        <div class="guide-related-topbar">
          <h3 class="guide-related-title">Related Articles</h3>
          <a href="blogs.html" class="guide-related-all-link">
            <span>View all articles</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
        <div class="guide-related-grid">
          ${relatedCardsHtml}
        </div>
      </div>
    </section>

    <!-- Pre-Footer CTA Banner -->
    <aside class="guide-cta-banner" aria-label="Ready for your new hair">
      <div class="container guide-cta-container">
        <div class="guide-cta-left">
          <span class="guide-cta-kicker">${article.ctaKicker || 'READY FOR YOUR NEW HAIR?'}</span>
          <h2 class="guide-cta-title">${article.ctaTitle || "Let's create a look that feels like you."}</h2>
        </div>

        <div class="guide-cta-right">
          <div class="guide-cta-actions">
            <a href="https://wa.me/919717114138?text=Hello%20Doctor%20Comb%2C%20I%20want%20to%20book%20a%20private%20hair%20consultation" target="_blank" rel="noopener" class="guide-cta-btn">
              <span>Enquire on WhatsApp</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a href="contact.html" class="guide-cta-btn-outline">
              <span>Visit Clinic</span>
            </a>
          </div>
          <div class="guide-cta-side-text" aria-hidden="true">
            PLAN.<br />
            FIT.<br />
            STYLE.<br />
            CONFIDENCE.
          </div>
        </div>
      </div>
    </aside>
  </main>

  <!-- ==========================================================================
       GLOBAL FOOTER (DOCTOR COMB REPLACEMENT)
       ========================================================================== -->
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        
        <div class="footer-brand">
          <a href="index.html" class="nav-logo" style="margin-bottom: 16px; text-decoration: none;">
            <div class="nav-logo-icon">
              <img src="assets/brand/Submark.png" alt="Doctor Comb Submark" class="nav-logo-submark">
            </div>
            <div class="nav-logo-text">
              <span class="nav-logo-title">DOCTOR COMB</span>
            </div>
          </a>
          <p>
            Natural, non-surgical hair replacement in under 60 minutes. 100% natural human hair systems customized to your hairline, skin tone, and lifestyle.
          </p>
          <div style="font-weight: 800; color: #FFFFFF; font-size: 1.15rem; margin-top: 14px;">
            📞 Helpline: <a href="tel:+919717114138" style="color: #FFFFFF; text-decoration: none;">+91 97171 14138</a>
          </div>
        </div>

        <div>
          <h3 class="footer-col-title">Quick Links</h3>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="services.html">Services & Methods</a></li>
            <li><a href="products.html">Hair Systems & Products</a></li>
            <li><a href="blogs.html">Expert Hair Journal</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="index.html#reviews">Client Reviews</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-col-title">Our Clinic Location</h3>
          <ul class="footer-links">
            <li style="color: #FFFFFF; font-weight: 600; line-height: 1.5;">Doctor Comb<br>48, First Floor, Gurudwara Road,<br>Opp. Radhu Palace, West Guru Angad Nagar,<br>Nearest Metro Nirman Vihar, Delhi – 110092</li>
            <li><a href="https://maps.app.goo.gl/L9i6q9FUrxUS6i3t8" target="_blank" rel="noopener" style="color: var(--brand-primary); font-weight: 700;">Get Google Directions ↗</a></li>
            <li style="margin-top: 10px; color: #94A3B8; font-size: 0.88rem;">
              Mon – Sun: 10:00 AM – 8:00 PM<br>(Tuesday Closed)
            </li>
          </ul>
        </div>

      </div>

      <div class="footer-bottom">
        <div>This website is owned and managed by Doctor Comb</div>
        <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
          <span>100% Confidential VIP Care</span>
          <span>•</span>
          <a href="contact.html" style="color: #94A3B8; text-decoration: none;">Book Consultation</a>
        </div>
      </div>
    </div>
  </footer>

  <script src="global-components.js"></script>
  <script src="app.js"></script>
</body>
</html>
`;
}

async function runGenerator() {
  console.log('🚀 Starting Doctor Comb Static Blog Generator...');

  // 1. Fetch from Sanity
  const sanityPosts = await fetchSanityPosts();

  // 2. Format Sanity articles
  const liveArticles = sanityPosts.map(post => {
    const slug = post.slug || post._id;
    const formattedDate = post.date ? new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recent';
    return {
      slug: slug,
      title: post.title,
      category: post.category || 'Buying Guide',
      date: formattedDate,
      readTime: post.readTime || '5 min read',
      img: post.img || 'assets/images/blog_hero.jpg',
      author: post.author || 'Dr. Meera Sharma',
      authorRole: post.authorRole || 'Chief Hair Specialist • Doctor Comb',
      authorAvatar: (post.author || 'Dr').slice(0, 2),
      excerpt: post.excerpt || (post.title + ' - Read the complete hair restoration guide.'),
      takeaway: post.takeaway || 'Non-surgical hair systems give you instant, natural hair in 45 minutes without surgery.',
      proTip: post.proTip || '',
      sidebarImg: post.sidebarImg || '',
      sidebarCaption: post.sidebarCaption || '',
      ctaKicker: post.ctaKicker || '',
      ctaTitle: post.ctaTitle || '',
      content: portableTextToHtml(post.body)
    };
  });

  // 3. Live Sanity posts are the single source of truth when present; otherwise fallback to base curated articles
  const allArticles = liveArticles.length > 0 ? liveArticles : BASE_ARTICLES;
  console.log(`📝 Total articles to build: ${allArticles.length}`);

  // 4. Generate standalone .html file for each article
  allArticles.forEach(article => {
    const fileName = `${article.slug}.html`;
    const filePath = path.join(__dirname, fileName);
    const htmlContent = renderHtmlTemplate(article, allArticles);

    fs.writeFileSync(filePath, htmlContent, 'utf8');
    console.log(`  ✓ Generated: ${fileName}`);
  });

  // 4b. Pre-render all articles directly into blogs.html for instantaneous SEO and visual completeness
  const blogsHtmlPath = path.join(__dirname, 'blogs.html');
  if (fs.existsSync(blogsHtmlPath)) {
    let blogsHtml = fs.readFileSync(blogsHtmlPath, 'utf8');
    const cardsHtml = allArticles.map((article, idx) => {
      const rawCat = (article.category || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      let normCat = 'guides';
      if (rawCat.includes('solut') || rawCat.includes('bond') || rawCat.includes('patch')) normCat = 'hair-solutions';
      else if (rawCat.includes('care') || rawCat.includes('style') || rawCat.includes('mainten')) normCat = 'care-tips';
      else normCat = 'guides';

      return `        <!-- Card ${idx + 1}: ${article.title} -->
        <a href="${article.slug}.html" class="editorial-blog-card" data-category="${normCat}" id="blog-card-${article.slug}">
          <div class="editorial-card-media">
            <img src="${article.img}" alt="${article.title}" class="editorial-card-img" loading="lazy">
          </div>
          <div class="editorial-card-body">
            <span class="editorial-card-tag">${article.category}</span>
            <h2 class="editorial-card-title">${article.title}</h2>
            <p class="editorial-card-excerpt">
              ${article.excerpt}
            </p>
            <span class="editorial-card-link">READ MORE →</span>
          </div>
        </a>`;
    }).join('\n\n');

    blogsHtml = blogsHtml.replace(
      /(<div class="blog-editorial-grid" id="blogGridContainer"[^>]*>)[\s\S]*?(<\/div>\s*<\/div>\s*<\/main>)/i,
      `$1\n\n${cardsHtml}\n\n      $2`
    );
    fs.writeFileSync(blogsHtmlPath, blogsHtml, 'utf8');
    console.log(`  ✓ Updated blogs.html with all ${allArticles.length} live articles.`);
  }

  // 5. Auto-Generate Dynamic sitemap.xml
  const today = new Date().toISOString().split('T')[0];
  const sitemapUrls = [
    `  <url>
    <loc>${SANITY_CONFIG.siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`,
    `  <url>
    <loc>${SANITY_CONFIG.siteUrl}/blogs.html</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`,
    ...allArticles.map(article => `  <url>
    <loc>${SANITY_CONFIG.siteUrl}/${article.slug}.html</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`)
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log('  ✓ Generated: sitemap.xml (with all new article URLs)');

  // 6. Auto-Generate robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SANITY_CONFIG.siteUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(__dirname, 'robots.txt'), robotsTxt, 'utf8');
  console.log('  ✓ Generated: robots.txt (pointing crawlers to sitemap.xml)');

  console.log('🎉 All standalone blog HTML pages & sitemap generated successfully!');
}

runGenerator();
