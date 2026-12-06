const fs = require('fs');
const path = require('path');
const https = require('https');

// Everything the site serves lives in public/ (HTML pages, assets, dist bundles, sitemap, robots).
const SITE_DIR = path.join(__dirname, '..', 'public');

const SANITY_CONFIG = {
  projectId: 'x7c5k7yy',
  dataset: 'production',
  apiVersion: '2023-05-03',
  siteUrl: 'https://doctorcombwebsite.vercel.app'
};

// Built-in Curated Articles (High-Value SEO, Google Helpful Content & E-E-A-T Compliant)
const BASE_ARTICLES = [
  {
    slug: 'hair-bonding-vs-hair-taping',
    title: 'Hair Bonding vs Hair Taping: Which Hair Patch Attachment Method Is Best for You?',
    seoTitle: 'Hair Bonding vs Hair Taping: Best Hair Patch Method | Doctor Comb Delhi',
    category: 'HAIR SOLUTIONS',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '6 min read',
    img: 'assets/images/blog_card_1.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'AK',
    keywords: [
      'hair bonding vs hair taping',
      'hair patch attachment methods',
      'non-surgical hair replacement Delhi',
      'waterproof hair bonding glue',
      'hair patch tape for sensitive skin',
      'Doctor Comb Nirman Vihar'
    ],
    excerpt: 'Confused between hair bonding and hair taping? Compare hold time, sweat resistance, cost, and scalp comfort for Delhi weather to pick the right hair patch method.',
    takeaway: 'Hair bonding uses medical-grade liquid adhesive for a 4 to 6 week waterproof hold—ideal for gym-goers and swimmers. Hair taping uses gentle hypoallergenic double-sided strips lasting 2 to 4 weeks—ideal for sensitive scalps and quick at-home removal.',
    proTip: 'In humid Delhi summers, pairing a breathable French lace front with perimeter medical tape and a thin liquid seal at the hairline gives you maximum airflow and a rock-solid hold.',
    sidebarImg: 'assets/images/service_bonding.jpg',
    sidebarCaption: 'Precision perimeter bonding and tape alignment ensure an undetectable hairline in any light.',
    content: `
      <h2>Hair Bonding vs Hair Taping: The Simple Difference</h2>
      <p>When you choose a <a href="products.html">non-surgical hair patch</a>, the hair quality is only half the story—how it stays on your head matters just as much. The two most popular attachment methods in India are <strong>hair bonding</strong> (liquid adhesive) and <strong>hair taping</strong> (double-sided medical tape).</p>
      <p>Both methods look completely natural and keep your hair system secure through daily life. However, they differ in hold duration, sweat resistance, and how you clean them. Choosing the right one depends on your scalp type, workout routine, and how often you want to visit a clinic.</p>

      <div class="guide-pullquote">
        <span class="guide-quote-icon">&ldquo;</span>
        <p class="guide-quote-text">The best attachment method isn't about strength alone — it's about matching your scalp chemistry, sweat levels, and maintenance schedule.</p>
        <span class="guide-quote-attribution">DOCTOR COMB</span>
      </div>

      <h2>Quick Comparison: Hair Bonding vs Hair Taping</h2>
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
              <td><strong>Water &amp; Sweat Proof</strong></td>
              <td>100% waterproof (swim &amp; gym safe)</td>
              <td>Sweat &amp; shower resistant</td>
            </tr>
            <tr>
              <td><strong>At-Home Removal</strong></td>
              <td>Clinic visit recommended</td>
              <td>Easy 2-minute DIY release</td>
            </tr>
            <tr>
              <td><strong>Scalp Sensitivity</strong></td>
              <td>Best for normal/oily scalps</td>
              <td>Best for sensitive or dry scalps</td>
            </tr>
            <tr>
              <td><strong>Best Base Match</strong></td>
              <td>Mirage Thin Skin &amp; French Lace</td>
              <td>Poly Perimeter &amp; Monofilament</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>1. What Is Hair Bonding? (Medical Liquid Adhesive)</h2>
      <p>In <strong>hair bonding</strong>, a trained stylist applies a thin layer of medical-grade, skin-safe liquid adhesive (such as Ghost Bond or Ultra Hold) around the bald area of your scalp. Once the adhesive turns clear, your hair patch is pressed down firmly for a seamless, zero-gap seal.</p>
      <ul>
        <li><strong>How long it lasts:</strong> 4 to 6 weeks of uninterrupted hold before your next <a href="how-often-does-a-hair-patch-need-maintenance.html">hair patch maintenance</a> visit.</li>
        <li><strong>Who should choose it:</strong> Active men, gym enthusiasts, swimmers, and anyone who sweats heavily in Delhi's summer heat.</li>
        <li><strong>Natural feel:</strong> Once cured, it feels like your own scalp with zero edge lift, even if someone runs their fingers through your hair.</li>
      </ul>

      <h2>2. What Is Hair Taping? (Medical Double-Sided Strips)</h2>
      <p><strong>Hair taping</strong> uses pre-cut, hypoallergenic double-sided strips (such as Walker No-Shine or Supertape) placed neatly along the outer border of the hair system base.</p>
      <ul>
        <li><strong>How long it lasts:</strong> 2 to 4 weeks, depending on scalp oiliness and humidity.</li>
        <li><strong>Who should choose it:</strong> First-time wearers, people with sensitive skin, and clients who prefer removing and cleaning their system at home.</li>
        <li><strong>Quick cleanup:</strong> Releases cleanly in under 2 minutes using a gentle citrus-based solvent without leaving stubborn glue residue.</li>
      </ul>

      <h2>Can You Combine Bonding and Taping?</h2>
      <p>Yes! Many clients at our <a href="contact.html">Nirman Vihar, Delhi clinic</a> use a hybrid approach: medical tape along the sides and back for easy cleanup, and a thin, matte liquid bond at the front hairline for an invisible, camera-ready finish. You can also explore chemical-free options like <a href="services.html">hair clipping and hair weaving</a> if you prefer zero adhesives.</p>

      <h2>Which One Should You Choose?</h2>
      <p>If you want a "fix it and forget it" routine where you visit our clinic once a month for a full wash, trim, and re-bonding, go with <strong>Hair Bonding</strong>. If you want maximum breathability, gentle skin contact, and the freedom to remove your patch at home, <strong>Hair Taping</strong> is the smarter choice.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Is hair bonding glue safe for my scalp?</h3>
      <p>Yes. At Doctor Comb, we only use FDA-compliant, medical-grade, latex-free adhesives designed specifically for prolonged skin contact. We also perform a quick patch test if you have sensitive skin.</p>
      <h3>Can I sleep and shower normally with hair tape?</h3>
      <p>Yes, medical-grade hair tapes are water-resistant and hold securely during daily showers and sleep. Just avoid very hot water directly on the tape line for the first 24 hours after application.</p>
      <h3>Which lasts longer in Delhi humidity—bonding or taping?</h3>
      <p>Liquid hair bonding typically lasts 1 to 2 weeks longer than tape during peak monsoon and summer humidity in Delhi NCR because it forms a continuous waterproof seal.</p>
    `
  },
  {
    slug: 'how-to-care-for-your-hair-system',
    title: 'How to Care for Your Hair System: Daily Washing, Brushing & Longevity Guide',
    seoTitle: 'How to Care for Your Hair System & Hair Patch | Doctor Comb Delhi',
    category: 'CARE TIPS',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '6 min read',
    img: 'assets/images/blog_card_2.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'Dr',
    keywords: [
      'how to care for hair system',
      'hair patch washing guide',
      'extend hair patch lifespan',
      'sulfate free shampoo for hair patch',
      'Remy human hair system care',
      'Doctor Comb Delhi'
    ],
    excerpt: 'Learn how to wash, brush, condition, and sleep with your human hair system so it stays soft, tangle-free, and natural for 10 to 14 months.',
    takeaway: 'Use cool or lukewarm water, sulfate-free moisturizing shampoo, downward gliding strokes, and a silk pillowcase. Proper care keeps 100% Remy human hair systems soft and tangle-free for 10 to 14 months.',
    proTip: 'Never brush your hair system while it is soaking wet. Pat dry with a microfiber towel, apply a pea-sized drop of argan leave-in serum, and detangle gently from ends to roots.',
    sidebarImg: 'assets/images/blog_styling_care.jpg',
    sidebarCaption: 'Gentle downward washing and sulfate-free hydration keep 100% Remy human hair soft for months.',
    content: `
      <h2>Why Hair System Care Is Different From Natural Hair</h2>
      <p>A premium <a href="products.html">100% Remy human hair system</a> looks and moves just like growing hair, but there is one key difference: it does not receive natural oils (sebum) from your scalp. Because of this, harsh shampoos, hot water, and rough towel drying can dry out the strands faster than normal hair.</p>
      <p>The good news? Following a simple 5-minute care routine keeps your hair patch silky, shiny, and shedding-free for up to a full year.</p>

      <h2>1. How to Wash Your Hair Patch Without Tangling</h2>
      <p>Wash your hair system 2 to 3 times a week—never every day—unless you work out heavily. Follow these steps in the shower:</p>
      <ul>
        <li><strong>Use cool or lukewarm water:</strong> Hot water softens medical adhesives and can loosen hand-tied knots on <a href="base-materials-guide.html">French lace bases</a>.</li>
        <li><strong>Switch to sulfate-free &amp; paraben-free shampoo:</strong> Regular drugstore shampoos strip moisture. Use a gentle moisturizing cleanser.</li>
        <li><strong>Wash in one downward direction:</strong> Never scrub your head in circles. Smooth the lather gently from crown to tips to prevent matting.</li>
        <li><strong>Condition mid-lengths to ends only:</strong> Keep heavy conditioner half an inch away from the base mesh so it doesn't weaken the knots or adhesive.</li>
      </ul>

      <h2>2. Brushing &amp; Detangling the Right Way</h2>
      <p>Rough brushing is the number-one cause of premature hair shedding in hair patches.</p>
      <ul>
        <li>Always use a <strong>wide-tooth comb</strong> or a <strong>loop brush</strong> made for hair systems.</li>
        <li>Support the base gently with one hand while combing from the bottom tips upward toward the roots.</li>
        <li>Never tug through a knot when the hair is dripping wet; wait until it is 80% dry and lightly misted with leave-in conditioner.</li>
      </ul>

      <h2>3. Heat Styling &amp; Sun Protection</h2>
      <p>Because Doctor Comb systems use real human hair, you can blow-dry and style them. Just keep your dryer on a <strong>cool or medium setting</strong> and apply a heat-protectant spray first. If you spend long hours outdoors in Delhi sunlight, use a UV-protectant leave-in serum to prevent colour fading or dryness.</p>

      <h2>4. Nighttime Care: Protect Your Hairline While You Sleep</h2>
      <p>Cotton pillowcases absorb moisture and create friction as you toss and turn, leading to frizz and split ends. Switching to a <strong>mulberry silk or satin pillowcase</strong> reduces friction by over 50%, keeping your hairline smooth and extending your system's lifespan.</p>

      <h2>Quick Care Do's &amp; Don'ts</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>DO THIS</th>
              <th>AVOID THIS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Wash 2–3 times a week with cool water</td>
              <td>Using hot water or harsh anti-dandruff shampoos</td>
            </tr>
            <tr>
              <td>Pat dry gently with a microfiber towel</td>
              <td>Rubbing vigorously with a rough cotton towel</td>
            </tr>
            <tr>
              <td>Use argan or silicone-based leave-in serum</td>
              <td>Applying heavy coconut/mustard oil near the base</td>
            </tr>
            <tr>
              <td>Book clinic servicing every 3–4 weeks</td>
              <td>Letting adhesive break down for 2+ months</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Need a deep keratin wash or re-bonding? Visit our <a href="contact.html">Nirman Vihar clinic</a> or read our guide on <a href="daily-styling-care.html">daily styling in Indian weather</a>.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can I oil my hair patch?</h3>
      <p>Avoid heavy traditional oils like coconut or almond oil near the base, as oil can dissolve hair bonding adhesives. Instead, apply 2–3 drops of lightweight argan serum to the mid-lengths and ends.</p>
      <h3>How long does a good human hair system last?</h3>
      <p>With proper washing, sulfate-free products, and regular 3–4 week clinic servicing, a quality Remy human hair patch lasts 8 to 14 months depending on the base thickness.</p>
      <h3>Can I use hair wax or gel on a hair system?</h3>
      <p>Yes, choose alcohol-free, water-soluble styling creams or matte clays so they rinse out easily without leaving buildup on the hair strands.</p>
    `
  },
  {
    slug: 'choosing-the-right-hair-replacement-method',
    title: 'Choosing the Right Hair Replacement Method: Bonding, Taping, Clipping or Weaving?',
    seoTitle: 'Choosing the Right Hair Replacement Method | Doctor Comb Delhi',
    category: 'GUIDES',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '7 min read',
    img: 'assets/images/blog_card_3.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'AK',
    keywords: [
      'choosing hair replacement method',
      'hair bonding vs clipping vs weaving',
      'best hair patch method in India',
      'non-surgical hair replacement methods',
      'hair weaving vs hair bonding Delhi'
    ],
    excerpt: 'Compare hair bonding, taping, clipping, and weaving in simple terms. Find the safest, most natural non-surgical hair replacement method for your lifestyle.',
    takeaway: 'Choose Hair Bonding for 24/7 sports and swimming security, Hair Taping for easy home care and sensitive skin, Hair Clipping for zero shaving and night-time removal, and Hair Weaving for a 100% glue-free fixed option.',
    proTip: 'Bring a photo of your preferred hairstyle to your consultation—our stylists match the hair density, wave pattern, and attachment method to that exact look.',
    sidebarImg: 'assets/images/clinic_interior.jpg',
    sidebarCaption: 'Private VIP consultation suites at Doctor Comb Nirman Vihar for 1-on-1 method matching.',
    content: `
      <h2>Why One Method Doesn't Fit Everyone</h2>
      <p>Every person's hair loss pattern, scalp oiliness, and daily routine are unique. A corporate executive travelling every week needs something different from a college athlete or someone who prefers removing their hair system before bed.</p>
      <p>At <a href="services.html">Doctor Comb</a>, we offer four proven non-surgical hair replacement methods—all completed in under 60 minutes with zero pain and zero surgery. Here is how to pick the one that fits your life.</p>

      <h2>Side-by-Side Comparison of the 4 Hair Replacement Methods</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>METHOD</th>
              <th>HOLD TYPE</th>
              <th>SHAVING NEEDED?</th>
              <th>BEST FOR</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hair Bonding</strong></td>
              <td>Fixed 4–6 weeks (liquid)</td>
              <td>Yes (top bald area)</td>
              <td>Gym, swimming, 24/7 natural feel</td>
            </tr>
            <tr>
              <td><strong>Hair Taping</strong></td>
              <td>2–4 weeks (medical tape)</td>
              <td>Yes (top bald area)</td>
              <td>Sensitive skin, easy DIY cleaning</td>
            </tr>
            <tr>
              <td><strong>Hair Clipping</strong></td>
              <td>Daily snap-on clips</td>
              <td>No shaving required</td>
              <td>Night-time removal, thinning hair</td>
            </tr>
            <tr>
              <td><strong>Hair Weaving</strong></td>
              <td>Fixed 4–6 weeks (braided)</td>
              <td>No shaving required</td>
              <td>100% chemical-free &amp; glue-free</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>1. Hair Bonding (Best for Active Lifestyles)</h2>
      <p>Hair bonding uses skin-safe liquid adhesive to lock the hair patch onto the scalp for 4 to 6 weeks. It is 100% waterproof, meaning you can hit the gym, swim, ride a bike with a helmet, and sleep without ever worrying about movement.</p>

      <h2>2. Hair Taping (Best for Sensitive Scalps &amp; DIY Care)</h2>
      <p>Medical-grade double-sided tape strips hold the perimeter firmly for 2 to 4 weeks. Many clients love taping because it releases cleanly at home in minutes with a gentle solvent, giving you full control over your hygiene schedule. Read our detailed <a href="hair-bonding-vs-hair-taping.html">Hair Bonding vs Hair Taping comparison</a> to learn more.</p>

      <h2>3. Hair Clipping (Best for Zero Shaving &amp; Flexible Wear)</h2>
      <p>If you don't want to shave your existing thinning hair or want the freedom to take your hair system off every night like a cap, <strong>hair clipping</strong> is ideal. Tiny silicone-coated micro-clips snap securely onto your natural side and back hair in 30 seconds.</p>

      <h2>4. Hair Weaving (100% Glue-Free &amp; Chemical-Free)</h2>
      <p>In <strong>hair weaving</strong>, your existing perimeter hair is braided into a flat, comfortable micro-track, and the hair patch is stitched neatly onto that track. There is zero glue, zero tape, and zero shaving—making it popular among clients with adhesive allergies.</p>

      <h2>How We Match Your Method at Doctor Comb</h2>
      <p>During your free, private consultation at our <a href="contact.html">Nirman Vihar, Delhi clinic</a>, we inspect your scalp moisture, existing hair strength, and desired hairstyle. You can touch and compare bases in person before making any decision.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Which hair replacement method looks the most natural?</h3>
      <p>Hair bonding and hair taping with a French lace or Mirage thin-skin base offer the most undetectable front hairline, as the base sits flush against the skin.</p>
      <h3>Does hair clipping damage existing hair?</h3>
      <p>No, when fitted properly with silicone-padded micro-clips and rotated slightly during wear, clipping does not pull or damage healthy side hair.</p>
      <h3>Can I switch methods later?</h3>
      <p>Yes! Many clients start with taping or clipping and later switch to bonding—or vice versa—using the same custom-fitted hair system.</p>
    `
  },
  {
    slug: 'how-often-does-a-hair-patch-need-maintenance',
    title: 'How Often Does a Hair Patch Need Maintenance? Complete Service Schedule & Cost',
    seoTitle: 'Hair Patch Maintenance Schedule & Service Guide | Doctor Comb Delhi',
    category: 'CARE TIPS',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '5 min read',
    img: 'assets/images/blog_card_4.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'Dr',
    keywords: [
      'hair patch maintenance',
      'how often hair patch service',
      'hair patch servicing cost Delhi',
      'hair system re-bonding',
      'hair patch cleaning clinic Delhi'
    ],
    excerpt: 'Find out exactly how often a hair patch needs servicing, what happens during a 45-minute clinic maintenance session, and how to keep your scalp healthy.',
    takeaway: 'Most bonded or taped hair patches need clinic servicing every 3 to 4 weeks. A 45-minute session includes painless removal, scalp exfoliation, natural hair trimming, base sanitization, and fresh re-attachment.',
    proTip: 'Never delay servicing beyond 5 weeks—your natural hair grows underneath and can cause adhesive breakdown, itchiness, or uneven perimeter lifting.',
    sidebarImg: 'assets/images/service_taping.jpg',
    sidebarCaption: 'Routine 45-minute servicing keeps your scalp fresh, itch-free, and seamlessly blended.',
    content: `
      <h2>Why Regular Hair Patch Maintenance Matters</h2>
      <p>Even though the hair on your patch doesn't grow, your natural hair underneath and on the sides continues growing at roughly half an inch per month. Over 3 to 4 weeks, this growth—combined with natural scalp oils, sweat, and Delhi dust—gradually softens the perimeter adhesive.</p>
      <p>Regular servicing keeps your hairline crisp, prevents scalp odour or dandruff, and dramatically extends the life of your <a href="products.html">hair system</a>.</p>

      <h2>Ideal Maintenance Schedule by Method</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>ATTACHMENT TYPE</th>
              <th>RECOMMENDED INTERVAL</th>
              <th>SESSION TIME</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hair Bonding (Liquid)</strong></td>
              <td>Every 3 to 4 weeks</td>
              <td>45–60 minutes</td>
            </tr>
            <tr>
              <td><strong>Hair Taping (Strips)</strong></td>
              <td>Every 2 to 3 weeks (or DIY at home)</td>
              <td>30–45 minutes</td>
            </tr>
            <tr>
              <td><strong>Hair Weaving (Braided)</strong></td>
              <td>Every 4 to 6 weeks (tightening)</td>
              <td>45–60 minutes</td>
            </tr>
            <tr>
              <td><strong>Hair Clipping (Snap-on)</strong></td>
              <td>Wash every 10–14 days at home</td>
              <td>15 minutes</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What Happens During a 45-Minute Servicing Session?</h2>
      <p>At <a href="contact.html">Doctor Comb Nirman Vihar</a>, every maintenance visit takes place in a private cabin and follows a 5-step clinical hygiene protocol:</p>
      <ol>
        <li><strong>Painless Adhesive Release:</strong> We mist medical-grade citrus solvent around the edges so the patch lifts off effortlessly without pulling a single strand.</li>
        <li><strong>Deep Scalp Cleansing &amp; Exfoliation:</strong> Your scalp is shampooed, exfoliated, and massaged with soothing botanical tonics to keep pores clean and healthy.</li>
        <li><strong>Side &amp; Back Haircut:</strong> Your growing biological hair is neatly faded and blended to match your hair patch's exact length and style.</li>
        <li><strong>Base Sanitization &amp; Keratin Wash:</strong> Old glue or tape is completely cleared from the base mesh, and the human hair receives a nourishing moisture mask.</li>
        <li><strong>Fresh Re-Attachment &amp; Styling:</strong> New medical adhesive or tape is applied, aligned to your natural hairline, and blow-dried to perfection.</li>
      </ol>

      <h2>Can You Do Hair Patch Maintenance at Home?</h2>
      <p>If you use <strong>hair taping</strong> or <strong>hair clipping</strong>, yes! Many clients learn our simple 15-minute home cleanup routine and only visit the clinic once every 2 months for a haircut and deep conditioning. For full-head liquid bonding, clinic servicing is recommended for the cleanest hairline finish.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How much does hair patch servicing cost in Delhi?</h3>
      <p>Routine hair patch servicing at reputable Delhi clinics typically ranges from ₹800 to ₹1,800 per visit, depending on whether you need tape/glue re-attachment, a haircut, and deep conditioning.</p>
      <h3>What happens if I skip maintenance for 2 months?</h3>
      <p>Skipping service for too long allows sweat and sebum to degrade the glue, which can cause edge lifting, itching, and harder glue cleanup on the lace or skin base.</p>
      <h3>Does the servicing process hurt?</h3>
      <p>Not at all. Medical release solvents dissolve adhesives in under 60 seconds, making detachment completely painless.</p>
    `
  },
  {
    slug: 'can-you-remove-a-hair-system',
    title: 'Can You Remove a Hair System? Safe Step-by-Step Removal & Reversibility Guide',
    seoTitle: 'Can You Remove a Hair System Safely? | Doctor Comb Delhi',
    category: 'HAIR SOLUTIONS',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '5 min read',
    img: 'assets/images/blog_card_5.jpg',
    author: 'Rohan Sethi',
    authorRole: 'Client Consultant • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'RS',
    keywords: [
      'can you remove a hair system',
      'how to remove hair patch at home',
      'hair patch adhesive remover',
      'is hair patch permanent',
      'safe hair system removal'
    ],
    excerpt: 'Yes, you can remove a hair system anytime with zero pain or scarring. Learn the safe 3-step removal process and what mistakes to avoid at home.',
    takeaway: 'Yes! A hair system is 100% reversible and can be safely removed in under 60 seconds using medical citrus release solvent—with zero scalp pain and zero damage to your natural hair follicles.',
    proTip: 'Never pull a bonded or taped hair patch off dry. Always spray adhesive remover along the perimeter and wait 60 seconds for it to dissolve cleanly.',
    sidebarImg: 'assets/images/blog_card_remove_system.jpg',
    sidebarCaption: 'Medical-grade citrus solvents release adhesives smoothly in seconds with zero skin irritation.',
    content: `
      <h2>100% Reversibility: Zero Commitment, Zero Scarring</h2>
      <p>One of the biggest reasons men prefer <a href="patch-vs-transplant.html">non-surgical hair replacement over a hair transplant</a> is complete freedom. A hair system is never permanent—you can remove it whenever you want, take a break, switch hairstyles, or stop wearing it altogether without any scars or medical side effects.</p>

      <h2>How to Safely Remove a Hair Patch in 3 Simple Steps</h2>
      <p>Whether you are removing a taped system at home or visiting our <a href="contact.html">Nirman Vihar clinic</a>, safe removal always follows these three steps:</p>
      <ol>
        <li><strong>Step 1 — Apply Medical Release Solvent:</strong> Spray a skin-safe citrus or alcohol-based adhesive remover (such as C-22) gently along the front hairline and perimeter edges. Wait 45 to 60 seconds so the solvent breaks down the bond.</li>
        <li><strong>Step 2 — Peel Gently From Back to Front:</strong> Using the flat pads of your fingers (never sharp fingernails), slowly lift and roll the base from the back crown toward the forehead. It should release smoothly with zero tugging.</li>
        <li><strong>Step 3 — Cleanse Scalp &amp; Base:</strong> Wipe away any leftover residue on your scalp with a soft cotton pad and wash with a mild clarifying shampoo. Soak or wipe the base clean before storing or re-applying.</li>
      </ol>

      <h2>3 Common Removal Mistakes to Avoid</h2>
      <ul>
        <li><strong>Never yank a dry patch:</strong> Pulling without solvent can stretch ultra-thin Mirage skin bases or tear delicate <a href="base-materials-guide.html">French lace mesh</a>.</li>
        <li><strong>Don't use household chemicals:</strong> Never use acetone, nail polish remover, or petrol-based thinners on your scalp—they irritate skin and ruin human hair cuticles.</li>
        <li><strong>Don't scrub lace with hard brushes:</strong> Use a soft cloth or gentle mirror-slide technique to roll glue off lace bases.</li>
      </ul>

      <h2>Want Daily On-and-Off Convenience?</h2>
      <p>If you want to remove your hair system every night before bed without using solvents, ask our stylists about <a href="choosing-the-right-hair-replacement-method.html">clip-on hair systems</a>—they snap off in under 10 seconds.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Will removing a hair patch damage my existing hair?</h3>
      <p>No. When removed with proper adhesive release solvent, your natural hair follicles and scalp remain completely healthy and undamaged.</p>
      <h3>How long does it take to remove a hair system?</h3>
      <p>A taped or bonded hair system takes 1 to 3 minutes to release safely once the solvent has soaked in.</p>
      <h3>Can I re-apply the same hair patch after removing it?</h3>
      <p>Yes! Once the base is cleaned and dried, the exact same hair patch can be re-taped or re-bonded immediately.</p>
    `
  },
  {
    slug: 'what-to-ask-before-getting-a-hair-patch',
    title: 'What to Ask Before Getting a Hair Patch: 7 Essential Questions for Delhi Clinics',
    seoTitle: 'What to Ask Before Getting a Hair Patch in Delhi | Doctor Comb',
    category: 'GUIDES',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '6 min read',
    img: 'assets/images/blog_card_6.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'Dr',
    keywords: [
      'what to ask before getting a hair patch',
      'best hair patch clinic in Delhi',
      'avoid fake synthetic hair patch',
      'Remy human hair patch check',
      'hair patch consultation questions'
    ],
    excerpt: 'Protect yourself from synthetic hair scams and hidden fees. Ask these 7 essential questions before booking a hair patch in Delhi NCR.',
    takeaway: 'Before buying a hair patch, always verify 5 things: 100% Remy human hair quality, breathable base suited for Indian summers, bleached front knots, private consultation cabins, and transparent monthly servicing costs.',
    proTip: 'Ask the clinic to show you the underside of the base in natural light before paying—real hand-tied French lace and thin skin bases look fine and translucent, never thick or plastic-like.',
    sidebarImg: 'assets/images/blog_card_what_to_ask.jpg',
    sidebarCaption: 'Always inspect hair texture, base breathability, and knot bleaching in person before booking.',
    content: `
      <h2>How to Choose a Trustworthy Hair Patch Clinic in Delhi NCR</h2>
      <p>With dozens of salons across Delhi advertising "miracle hair patches" at suspiciously low prices, it is easy for first-time buyers to end up with stiff synthetic fibers, itchy plastic bases, or unexpected monthly fees.</p>
      <p>Asking the right questions during your consultation instantly separates clinical specialists like <a href="index.html">Doctor Comb</a> from ordinary barber shops.</p>

      <h2>The 7 Vital Questions to Ask Before You Buy</h2>
      <ol>
        <li><strong>Is it 100% Remy Virgin Human Hair?</strong><br>Many budget clinics mix 30% to 50% synthetic fiber into their patches. Synthetic hair tangles, frizzes, and shines unnaturally under sunlight after just two washes. Always confirm 100% cuticle-aligned human hair.</li>
        <li><strong>Which base material suits Delhi's 45°C summers?</strong><br>Thick, cheap polyurethane bases trap sweat and cause itching. Ask for breathable <a href="base-materials-guide.html">French lace, Swiss lace, or hybrid bases</a> tailored for warm Indian weather.</li>
        <li><strong>Are the front hairline knots bleached?</strong><br>Unbleached knots look like tiny black dots on the forehead. Bleached single-knot hairlines make each strand look like it is growing directly from your scalp.</li>
        <li><strong>Do you offer 100% private VIP cabins?</strong><br>Hair replacement is personal. Make sure your scalp measurement, fitting, and haircut happen in a private, soundproof room—never an open salon floor.</li>
        <li><strong>What are the exact maintenance &amp; servicing charges?</strong><br>Some clinics sell a cheap patch and overcharge for monthly servicing. Get the full <a href="how-often-does-a-hair-patch-need-maintenance.html">maintenance cost</a> in writing upfront.</li>
        <li><strong>Can I inspect and touch the hair system before paying?</strong><br>Reputable clinics let you feel the hair softness, check colour matching against your side hair, and see real client transformations.</li>
        <li><strong>What kind of adhesives do you use?</strong><br>Insist on internationally tested, medical-grade, skin-safe adhesives and tapes—never cheap industrial glues.</li>
      </ol>

      <h2>Red Flags to Walk Away From</h2>
      <ul>
        <li>Prices that sound too good to be true (e.g., ₹3,000–₹4,000 for a "imported human hair patch").</li>
        <li>Refusal to tell you the exact base type or hair origin.</li>
        <li>High-pressure sales tactics forcing you to pay before seeing a sample.</li>
      </ul>

      <p>Ready for an honest, zero-pressure assessment? Book a free consultation at our <a href="contact.html">Nirman Vihar, Delhi clinic</a>.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How can I test if a hair patch is real human hair?</h3>
      <p>Real human hair feels soft, moves naturally when blown, and smells like burnt protein (not melted plastic) in a single-strand burn test.</p>
      <h3>Should I get a custom-made patch or a ready stock patch?</h3>
      <p>Ready stock patches are cut to fit your exact head template the same day in 45 minutes. Custom-made patches are ideal if you have an unusual grey hair percentage or specific curl pattern.</p>
      <h3>Is the consultation at Doctor Comb confidential?</h3>
      <p>Yes, 100%. All consultations and fittings at our Nirman Vihar studio are conducted in private one-on-one rooms.</p>
    `
  },
  {
    slug: 'hair-patch-delhi-guide',
    title: 'Non-Surgical Hair Patch in Delhi: Complete 2026 Price, Types & Clinic Guide',
    seoTitle: 'Hair Patch Price in Delhi (2026 Guide) & Best Types | Doctor Comb',
    category: 'Buying Guide',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '7 min read',
    img: 'assets/images/blog_consultation.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'Dr',
    keywords: [
      'hair patch in Delhi',
      'hair patch price in Delhi',
      'non-surgical hair replacement Delhi NCR',
      'best hair patch clinic Nirman Vihar',
      'French lace hair patch price',
      'mirage hair patch Delhi'
    ],
    excerpt: 'Complete 2026 guide to non-surgical hair patch prices in Delhi NCR (₹12,000–₹35,000), base types (French lace, Mirage, Silk), and how to avoid fake synthetic hair.',
    takeaway: 'Non-surgical hair patches deliver instant, full-density natural hair in 45 minutes with zero surgery or scars. In Delhi NCR, authentic 100% Remy human hair systems range from ₹12,000 to ₹35,000 depending on base technology.',
    proTip: 'Never judge a hair patch by price alone—compare base breathability, front knot bleaching, and 100% human hair quality before choosing.',
    sidebarImg: 'assets/images/why_choose_us_consultation.jpg',
    sidebarCaption: 'One-on-one scalp evaluation and hairline design at Doctor Comb, Nirman Vihar.',
    content: `
      <h2>Why Non-Surgical Hair Patching Is Booming in Delhi NCR</h2>
      <p>Over the last five years, <strong>non-surgical hair replacement</strong> (commonly called a hair patch or hair system) has become the fastest-growing hair restoration choice across Delhi, Noida, and Gurgaon. Unlike painful surgeries that take a year to show thin results, a modern <a href="products.html">100% human hair patch</a> gives you instant volume in a single 45-minute appointment.</p>
      <p>Whether you are preparing for a wedding, stepping into a leadership role, or simply tired of hiding thinning hair under caps, this guide breaks down everything you need to know about types, prices, and clinics in Delhi.</p>

      <h2>Hair Patch Price in Delhi NCR (2026 Breakdown)</h2>
      <p>Prices vary based on the base material, hair length, and density. Here is the realistic price range for authentic 100% Remy human hair systems in Delhi:</p>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>HAIR PATCH TYPE</th>
              <th>PRICE RANGE (DELHI NCR)</th>
              <th>LIFESPAN</th>
              <th>BEST FOR</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Monofilament / Border Base</strong></td>
              <td>₹12,000 – ₹16,000</td>
              <td>10–14 months</td>
              <td>First-time wearers, high durability</td>
            </tr>
            <tr>
              <td><strong>French Lace System</strong></td>
              <td>₹16,000 – ₹24,000</td>
              <td>8–12 months</td>
              <td>Hot Delhi summers, active gym wearers</td>
            </tr>
            <tr>
              <td><strong>Mirage Ultra-Thin Skin</strong></td>
              <td>₹18,000 – ₹28,000</td>
              <td>6–9 months</td>
              <td>Exposed &amp; slicked-back hairlines</td>
            </tr>
            <tr>
              <td><strong>Silk Base / Custom Hybrid</strong></td>
              <td>₹24,000 – ₹35,000</td>
              <td>10–14 months</td>
              <td>Realistic scalp parting, HD camera look</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Which Hair Patch Type Is Right for You?</h2>
      <ul>
        <li><strong>French Lace:</strong> Feather-light mesh with thousands of micro-pores that let heat and sweat escape—ideal for Delhi's 45°C summer.</li>
        <li><strong>Mirage (Thin Skin):</strong> A transparent 0.03mm–0.06mm polyurethane membrane that disappears completely against your skin for an invisible front hairline.</li>
        <li><strong>Silk Base:</strong> Uses a multi-layer silk top that hides knots entirely, creating the illusion of hair growing straight out of your scalp when parted.</li>
      </ul>
      <p>Compare all base options in our <a href="base-materials-guide.html">French Lace vs Mirage Skin vs Silk Base guide</a>.</p>

      <h2>What Happens at Your First Appointment?</h2>
      <p>At <a href="contact.html">Doctor Comb (Nirman Vihar, East Delhi)</a>, your transformation happens in four stress-free steps:</p>
      <ol>
        <li><strong>Private Consultation:</strong> We measure your hair loss area and match your exact natural hair colour, grey percentage, and wave texture.</li>
        <li><strong>Base &amp; Method Selection:</strong> Pick your ideal base and <a href="services.html">attachment method</a> (bonding, taping, clipping, or weaving).</li>
        <li><strong>Precision Fitting:</strong> Your scalp is prepped and the system is secured cleanly in under 20 minutes.</li>
        <li><strong>Custom Haircut &amp; Blending:</strong> Our master stylist cuts and blends the hair patch seamlessly into your natural sides.</li>
      </ol>

      <h2>Frequently Asked Questions</h2>
      <h3>Is a hair patch noticeable to others?</h3>
      <p>No. When matched to your natural hair density and fitted with a bleached-knot or thin-skin hairline, even friends and family standing inches away cannot tell.</p>
      <h3>How long does the whole process take?</h3>
      <p>From consultation to final haircut, your first hair patch fitting takes just 45 to 60 minutes.</p>
      <h3>Where is Doctor Comb located in Delhi?</h3>
      <p>Our clinic is at 48, First Floor, Gurudwara Road, Opp. Radhu Palace, West Guru Angad Nagar, Nearest Metro Nirman Vihar, Delhi – 110092.</p>
    `
  },
  {
    slug: 'daily-styling-care',
    title: 'Daily Styling & Washing Your Hair System: Pro Tips for Indian Climate',
    seoTitle: 'Daily Styling & Washing Hair Patch in Indian Climate | Doctor Comb',
    category: 'Care & Styling',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '5 min read',
    img: 'assets/images/blog_styling_care.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'AK',
    keywords: [
      'daily styling hair system',
      'hair patch care in Indian climate',
      'helmet wear with hair patch',
      'hard water hair patch care',
      'best shampoo for hair patch India'
    ],
    excerpt: 'Master daily styling, hard-water washing, humidity control, and helmet wear in Delhi NCR. Keep your hair system soft, fresh, and frizz-free every day.',
    takeaway: 'Protect your hair patch from Delhi hard water, dust, and humidity by washing twice a week with sulfate-free shampoo, using a lightweight leave-in serum, and wearing a breathable cotton liner under bike helmets.',
    proTip: 'Keep a travel-size leave-in mist and wide-tooth comb in your bag—a 10-second mist after riding a bike or commuting restores natural bounce instantly.',
    sidebarImg: 'assets/images/blog_card_care_wash.jpg',
    sidebarCaption: 'Simple daily hydration keeps your hair system looking freshly styled even in Delhi humidity.',
    content: `
      <h2>Dealing With Delhi Dust, Hard Water &amp; Humidity</h2>
      <p>Living in Delhi NCR puts unique stress on any hairstyle—scorching summers, monsoon humidity, pollution, and hard tap water. Without the right routine, hard water minerals can make a <a href="products.html">human hair patch</a> feel dry or dull within weeks.</p>
      <p>With a few smart adjustments, you can keep your hair system looking salon-fresh every single morning in under 3 minutes.</p>

      <h2>The 3 Golden Rules for Washing in Indian Weather</h2>
      <ul>
        <li><strong>Filter or Soften Your Rinse Water:</strong> If your home has high-TDS hard water, do your final rinse with filtered/RO water to prevent mineral buildup and dryness.</li>
        <li><strong>Use Sulfate-Free Moisture Shampoo:</strong> Cleanse only 2 to 3 times a week using cool water and smooth downward strokes—never scrub in circles.</li>
        <li><strong>Lock In Hydration With Serum:</strong> Apply 2–3 drops of argan or moroccan leave-in serum to damp hair to block humidity frizz all day.</li>
      </ul>

      <h2>How to Style Your Hair Patch Every Morning</h2>
      <ol>
        <li><strong>Lightly Dampen:</strong> Mist the hair with water or a leave-in conditioning spray to remove sleep creases.</li>
        <li><strong>Detangle Gently:</strong> Comb from ends to roots with a wide-tooth comb.</li>
        <li><strong>Style &amp; Set:</strong> Use a blow dryer on cool/medium air to lift the front hairline, then finish with a pea-sized amount of matte, water-based hair clay.</li>
      </ol>

      <h2>Riding a Bike With a Helmet: Zero Frizz Tips</h2>
      <p>Wearing a helmet with a hair patch is completely safe! Just follow two simple habits:</p>
      <ul>
        <li>Wear a thin, breathable <strong>cotton skull cap or bandana</strong> inside your helmet to absorb sweat and prevent rough helmet foam from rubbing the hair strands.</li>
        <li>Never put on a tight helmet immediately after applying heavy wax, as heat will flatten the style.</li>
      </ul>

      <p>Want to know how active workouts and swimming work? Read our <a href="gym-swim-lifestyle.html">Gym, Swim &amp; Bike Lifestyle Guide</a> or book a styling session at <a href="contact.html">Doctor Comb Nirman Vihar</a>.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can I comb my hair patch back or change my parting?</h3>
      <p>Yes! French lace, Silk base, and Mirage systems allow multi-directional styling, so you can switch from a side part to a textured quiff anytime.</p>
      <h3>Why does my hair patch feel dry after a month?</h3>
      <p>Dryness is usually caused by hard water, daily shampooing, or skipping leave-in conditioner. A 20-minute keratin conditioning spa at our clinic restores softness immediately.</p>
      <h3>Can I colour or dye my hair patch?</h3>
      <p>Yes, 100% human hair systems can be toned or coloured darker by a specialist, though we recommend letting a clinic stylist handle it to protect the base knots.</p>
    `
  },
  {
    slug: 'gym-swim-lifestyle',
    title: 'Can You Gym, Swim & Ride Bikes With a Hair Patch? The Honest Truth',
    seoTitle: 'Gym, Swim & Bike Riding With a Hair Patch | Doctor Comb Delhi',
    category: 'Active Lifestyle',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '6 min read',
    img: 'assets/images/blog_lifestyle.jpg',
    author: 'Rohan Sethi',
    authorRole: 'Fitness Coach & Hair System Specialist • Doctor Comb Delhi',
    authorAvatar: 'RS',
    keywords: [
      'gym with hair patch',
      'swimming with hair patch',
      'waterproof hair patch bonding',
      'bike helmet hair patch',
      'active lifestyle hair system India'
    ],
    excerpt: 'Worried about intense workouts, swimming pools, or bike helmets with a hair patch? Discover how waterproof medical adhesives and breathable lace bases hold up.',
    takeaway: 'Yes! With medical-grade waterproof bonding and a breathable French lace base, you can lift weights, run, swim in chlorinated pools, and wear tight bike helmets with zero lifting or slippage.',
    proTip: 'Wait 24 hours after a fresh hair bonding session before hitting a steam room or swimming pool so the medical adhesive cures to 100% waterproof strength.',
    sidebarImg: 'assets/images/lifestyle_water.jpg',
    sidebarCaption: 'Waterproof medical bonding lets you swim, sweat, and train with complete confidence.',
    content: `
      <h2>Sweat, Humidity &amp; Intensive Workouts: Will It Slip?</h2>
      <p>The number-one fear young men have before getting a <a href="products.html">hair patch</a> is simple: <em>"What happens when I sweat heavily at the gym, play cricket, or swim?"</em></p>
      <p>The honest truth is that modern non-surgical hair systems are engineered specifically for active lifestyles. When paired with the right base and medical-grade adhesive, your hair patch stays locked in place through intense cardio, heavy lifting, and monsoon rain.</p>

      <h2>1. Hitting the Gym &amp; Heavy Sweating</h2>
      <p>If you work out 4 to 6 days a week, two things matter most: <strong>breathability</strong> and <strong>sweat-proof bonding</strong>.</p>
      <ul>
        <li><strong>Choose French Lace or Hybrid Bases:</strong> Lace bases feature thousands of tiny ventilated pores that allow scalp heat and sweat to evaporate naturally instead of pooling underneath.</li>
        <li><strong>Use Waterproof Liquid Bonding:</strong> Medical acrylic/silicone adhesives like Ultra Hold or Ghost Bond Platinum are formulated to resist sweat and body heat.</li>
        <li><strong>Post-Workout Rinse:</strong> Rinse your hair with cool water after a heavy sweat session to wash away salt buildup, and pat dry gently.</li>
      </ul>

      <h2>2. Swimming in Pools &amp; Beaches</h2>
      <p>Can you dive into a swimming pool wearing a hair patch? <strong>Yes.</strong> Once your <a href="hair-bonding-vs-hair-taping.html">hair bonding</a> has cured for 24 hours, it is completely waterproof.</p>
      <ul>
        <li>Wet your hair with clean tap water and apply a little leave-in conditioner <em>before</em> entering a chlorinated pool—this prevents the hair strands from absorbing chlorine.</li>
        <li>Rinse thoroughly with fresh water right after swimming.</li>
      </ul>

      <h2>3. Riding Motorcycles With Tight Helmets</h2>
      <p>Thousands of our Delhi NCR clients commute daily on two-wheelers. A snug helmet will not pull off a properly bonded or taped hair system. Simply wear a soft cotton bandana or helmet liner underneath to reduce friction and absorb sweat.</p>

      <h2>Activity Safety Checklist</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th>ACTIVITY</th>
              <th>SAFE WITH HAIR PATCH?</th>
              <th>PRO RECOMMENDATION</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Gym &amp; Cardio</strong></td>
              <td>Yes (100% safe)</td>
              <td>French lace base + waterproof bond</td>
            </tr>
            <tr>
              <td><strong>Swimming</strong></td>
              <td>Yes (wait 24h post-service)</td>
              <td>Pre-wet hair &amp; apply leave-in serum</td>
            </tr>
            <tr>
              <td><strong>Bike / Helmet</strong></td>
              <td>Yes (100% safe)</td>
              <td>Wear a thin cotton skull cap inside</td>
            </tr>
            <tr>
              <td><strong>Football / Cricket</strong></td>
              <td>Yes (100% safe)</td>
              <td>Perimeter bonding or strong sports tape</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Want to test our breathable French lace systems in person? Book a private trial at <a href="contact.html">Doctor Comb Nirman Vihar</a>.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can someone pull my hair patch off during sports?</h3>
      <p>No. Properly cured medical hair bonding holds firmly against tugging, wind, and water pressure.</p>
      <h3>Will frequent gym sweating reduce my adhesive hold time?</h3>
      <p>Heavy daily sweating may shorten a 5-week hold to around 3–4 weeks, which is why athletes prefer French lace bases for faster sweat evaporation.</p>
      <h3>Is swimming in saltwater safe for a hair system?</h3>
      <p>Yes, just rinse out the salt water immediately afterward and apply a moisturizing conditioner to keep the human hair soft.</p>
    `
  },
  {
    slug: 'patch-vs-transplant',
    title: 'Hair Patch vs Hair Transplant in India: Cost, Results, Pain & Density Compared',
    seoTitle: 'Hair Patch vs Hair Transplant in India (2026 Comparison) | Doctor Comb',
    category: 'Comparison',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '7 min read',
    img: 'assets/images/blog_hero.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'Dr',
    keywords: [
      'hair patch vs hair transplant',
      'hair patch vs FUE transplant India',
      'cost of hair patch vs transplant Delhi',
      'non-surgical vs surgical hair restoration',
      'best option for grade 4 baldness'
    ],
    excerpt: 'Honest comparison of hair patch vs hair transplant in India: total cost, pain, healing time, donor limits, and final hair density so you can choose wisely.',
    takeaway: 'Hair transplants involve surgery, donor area limits, and 9 to 12 months of waiting with unpredictable density. A non-surgical hair patch delivers guaranteed full density in 45 minutes with zero pain, zero scars, and 100% reversibility.',
    proTip: 'If you have Grade 4+ baldness or a weak donor area at the back of your head, a custom non-surgical hair system achieves 2x–3x higher visual density than a transplant.',
    sidebarImg: 'assets/images/before_after.jpg',
    sidebarCaption: 'Instant, high-density transformation in a single 45-minute non-surgical session.',
    content: `
      <h2>Hair Patch vs Hair Transplant: Making the Right Choice</h2>
      <p>If you are experiencing noticeable hair loss or baldness, you have probably weighed two major solutions: a <strong>surgical hair transplant (FUE/FUT)</strong> or a <strong>non-surgical hair patch</strong>. Both aim to restore your hairline and confidence, but they work in completely different ways.</p>
      <p>Here is an honest, side-by-side breakdown of results, risks, and costs in India so you can decide what fits your goals.</p>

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
              <td><strong>Time to Full Results</strong></td>
              <td>45 minutes (Instant)</td>
              <td>9 to 12 months</td>
            </tr>
            <tr>
              <td><strong>Pain &amp; Scarring</strong></td>
              <td>Zero pain, zero scars</td>
              <td>Local anesthesia, donor area scarring</td>
            </tr>
            <tr>
              <td><strong>Density Guarantee</strong></td>
              <td>100% customizable full density</td>
              <td>Limited by donor hair follicles</td>
            </tr>
            <tr>
              <td><strong>Upfront Cost (Delhi)</strong></td>
              <td>₹12,000 – ₹35,000</td>
              <td>₹60,000 – ₹2,50,000+</td>
            </tr>
            <tr>
              <td><strong>Reversibility</strong></td>
              <td>100% reversible anytime</td>
              <td>Permanent &amp; irreversible</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>The Reality of Hair Transplants (FUE/FUT)</h2>
      <p>A hair transplant moves hair follicles from the back of your head (the donor area) to the bald top. While it can work well for minor receding hairlines, it comes with real limitations:</p>
      <ul>
        <li><strong>Donor limitations:</strong> If you have Grade 4, 5, or 6 baldness, you often don't have enough donor grafts to achieve thick coverage.</li>
        <li><strong>Long waiting period:</strong> Transplanted hair sheds first (shock loss) and takes 9 to 12 months to grow fully.</li>
        <li><strong>Ongoing medication:</strong> Many surgeons still prescribe lifelong finasteride or minoxidil to protect surrounding native hair.</li>
      </ul>

      <h2>Why Most Delhi Clients Choose Non-Surgical Hair Systems</h2>
      <p>With a custom <a href="products.html">100% Remy human hair patch</a>, you don't gamble on graft survival. You walk into our <a href="contact.html">Nirman Vihar clinic</a> before a wedding, job interview, or family celebration and walk out the same hour with natural, thick, breathable hair.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Which is better for advanced baldness (Grade 5 or 6)?</h3>
      <p>A non-surgical hair patch is far better for advanced baldness because it does not depend on your donor area and delivers full, even density across the entire crown.</p>
      <h3>Is a hair patch cheaper than a hair transplant?</h3>
      <p>Upfront, yes—a hair patch costs ₹12,000 to ₹35,000 compared to ₹60,000–₹2,50,000+ for surgery, with predictable low-cost monthly servicing.</p>
      <h3>Can I get a hair patch if I had a failed hair transplant?</h3>
      <p>Yes! Many clients visit Doctor Comb after an unsatisfactory transplant to achieve the thick, natural hairline they originally wanted.</p>
    `
  },
  {
    slug: 'base-materials-guide',
    title: 'French Lace vs Mirage Skin vs Silk Base: Which Hair Patch Base Suits Indian Skin?',
    seoTitle: 'French Lace vs Mirage Skin vs Silk Base Hair Patch | Doctor Comb',
    category: 'Buying Guide',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '6 min read',
    img: 'assets/images/product_lace.jpg',
    author: 'Amit Kapoor',
    authorRole: 'Master Stylist & Hair Patch Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'AK',
    keywords: [
      'French lace vs mirage skin',
      'silk base hair patch',
      'best hair patch base for Indian weather',
      'monofilament hair patch',
      'most natural hair patch base'
    ],
    excerpt: 'Understand the difference between French Lace, Mirage Thin Skin, Silk Base, and Monofilament hair patches—and which one suits Indian skin tones and heat best.',
    takeaway: 'French Lace is best for airflow in hot Indian summers; Mirage Thin Skin is best for invisible slicked-back hairlines; Silk Base is best for natural scalp parting; and Monofilament is best for long-term durability.',
    proTip: 'For Indian skin tones, a bleached-knot French lace front combined with a durable poly perimeter gives you both an invisible hairline and effortless tape cleanup.',
    sidebarImg: 'assets/images/product_lace.jpg',
    sidebarCaption: 'Ultra-breathable French Lace and Mirage Skin bases tailored to warm Indian scalp undertones.',
    content: `
      <h2>Why the Base Material Matters More Than You Think</h2>
      <p>The "base" is the thin cap material that holds the human hair strands and rests against your scalp. Choosing the right base determines how cool your head feels in 45°C Delhi summers, how invisible your front hairline looks, and how easy it is to clean.</p>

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
              <td>Long-term durability (12+ months)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>1. French Lace (Best for Indian Summers &amp; Gym)</h2>
      <p>French lace is a soft, breathable woven mesh that lets air circulate freely and allows sweat to evaporate. When the front knots are professionally bleached, the mesh disappears into warm Indian skin tones.</p>

      <h2>2. Mirage / Ultra-Thin Skin (Best for Exposed Hairlines)</h2>
      <p>Mirage uses a razor-thin, transparent polyurethane membrane (0.03mm–0.06mm) with V-looped hair—meaning there are zero knots. It blends seamlessly like a second skin, making it ideal if you comb your hair straight back.</p>

      <h2>3. Silk Base (Best for Realistic Scalp Parting)</h2>
      <p>Silk base systems feature a hidden layer of silk underneath the top mesh so knots are 100% concealed. When you part your hair down the middle or side, observers see what looks like real scalp skin.</p>

      <h2>4. Monofilament (Best for Everyday Durability)</h2>
      <p>Monofilament bases are slightly stronger than delicate lace and often feature a smooth poly perimeter for easy <a href="hair-bonding-vs-hair-taping.html">hair taping</a>. They routinely last 12 months or more with proper <a href="how-to-care-for-your-hair-system.html">care</a>.</p>

      <p>Explore all four base styles on our <a href="products.html">Hair Systems &amp; Products page</a> or visit <a href="contact.html">Doctor Comb Nirman Vihar</a> to compare them side by side.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Which hair patch base is best for Indian hot weather?</h3>
      <p>French Lace or a Lace-Center Hybrid is the best choice for hot and humid Indian cities like Delhi because of its superior ventilation.</p>
      <h3>Which base looks the most natural up close?</h3>
      <p>Mirage Thin Skin (V-looped) and Silk Base offer the highest close-up realism—even under bright sunlight or HD cameras.</p>
      <h3>How long does a Mirage thin skin hair patch last?</h3>
      <p>Because the membrane is ultra-thin for realism, Mirage bases typically last 6 to 9 months, whereas French lace and Monofilament last 8 to 14 months.</p>
    `
  },
  {
    slug: 'undetectable-hairline',
    title: 'How to Make Your Hair System 100% Undetectable Under Sunlight & HD Cameras',
    seoTitle: 'How to Make a Hair System Undetectable | Doctor Comb Delhi',
    category: 'Care & Styling',
    date: 'Nov 2026',
    isoDate: '2026-11-29T10:00:00+05:30',
    readTime: '5 min read',
    img: 'assets/images/what_is_hair_patching.jpg',
    author: 'Dr. Meera Sharma',
    authorRole: 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
    authorAvatar: 'Dr',
    keywords: [
      'undetectable hair system',
      'natural hairline hair patch',
      'bleached knots hair patch',
      'graduated hairline density',
      'invisible hair patch Delhi'
    ],
    excerpt: 'Discover the 4 secrets master stylists use—graduated density, bleached knots, undertone matching, and matte adhesives—for a 100% invisible hairline.',
    takeaway: 'An undetectable hairline depends on 4 things: graduated front density, bleached micro-knots, exact colour undertone matching, and zero-shine matte adhesives.',
    proTip: 'Avoid ordering overly thick 130%+ density all the way to the forehead—natural hairlines always start slightly softer and irregular in the first half-inch.',
    sidebarImg: 'assets/images/what_is_hair_patching.jpg',
    sidebarCaption: 'Graduated density and matte bonding create a hairline that passes even 4K close-up inspection.',
    content: `
      <h2>Why Some Hair Patches Look Fake—And How We Prevent It</h2>
      <p>We have all seen poorly fitted wigs with a thick, straight "wall of hair" across the forehead or an unnatural plastic shine. At <a href="index.html">Doctor Comb</a>, we fit systems for grooms, executives, and media professionals filmed on 4K cameras—where even a millimeter of error shows.</p>
      <p>Making a hair system 100% undetectable comes down to four precise techniques.</p>

      <h2>The 4 Golden Rules of an Undetectable Hairline</h2>
      <ol>
        <li><strong>Graduated Front Density:</strong> Natural hairlines are never a dense, straight line. We use 80%–90% lighter density in the first centimeter of the front rim, gradually building to full density behind it.</li>
        <li><strong>Bleached Micro-Knots or V-Looping:</strong> On <a href="base-materials-guide.html">French lace bases</a>, bleaching the tiny front knots removes dark dots so hairs appear to sprout directly from your skin pores.</li>
        <li><strong>Exact Colour &amp; Grey Undertone Matching:</strong> Natural Indian hair is rarely jet-black (#1)—it is usually a soft off-black (#1B) or dark espresso (#2) with subtle warm undertones. Matching your exact shade prevents any colour mismatch against your sideburns.</li>
        <li><strong>Matte, Zero-Shine Adhesives:</strong> Glossy glue reflects sunlight. We seal the front edge using matte-finish medical bonds and no-shine tapes so there is zero glare outdoors.</li>
      </ol>

      <h2>The Secret Final Step: Precision Temple Blending</h2>
      <p>Even the best hair patch will look disconnected if the haircut isn't blended into your natural side and back hair. Our master stylists feather and texturize the transition zone so the system flows seamlessly into your own hair.</p>

      <p>Want to see our natural hairline results in person? Book a private fitting at <a href="contact.html">Doctor Comb Nirman Vihar, Delhi</a>.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Can people tell I'm wearing a hair patch in bright sunlight?</h3>
      <p>No—when fitted with bleached knots, matte adhesive, and graduated density, the hairline blends naturally even in direct afternoon sunlight.</p>
      <h3>What density should I choose for a natural look?</h3>
      <p>For most men aged 25–45, a medium-light to medium density (95%–110%) looks the most realistic and age-appropriate.</p>
      <h3>Can I style my hair upward or spiked at the front?</h3>
      <p>Yes! With a Mirage thin-skin or bleached-knot French lace front, you can wear exposed, spiked, or swept-back hairstyles confidently.</p>
    `
  }
];

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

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
      const markDefs = Array.isArray(block.markDefs) ? block.markDefs : [];
      const text = (block.children || []).map(child => {
        let content = child.text || '';
        const marks = Array.isArray(child.marks) ? child.marks : [];
        if (marks.includes('strong')) content = `<strong>${content}</strong>`;
        if (marks.includes('em')) content = `<em>${content}</em>`;
        marks.forEach(markKey => {
          const def = markDefs.find(d => d._key === markKey);
          if (def && def._type === 'link' && def.href) {
            const isExternal = /^https?:\/\//i.test(def.href) && !def.href.includes('doctorcombwebsite.vercel.app');
            const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
            content = `<a href="${escapeHtmlAttr(def.href)}"${attrs}>${content}</a>`;
          }
        });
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
      html += `<figure class="guide-inline-figure"><img src="${block.url}" alt="${escapeHtmlAttr(block.alt || '')}" loading="lazy">${caption}</figure>`;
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

function extractFaqsFromHtml(contentHtml) {
  const faqSectionMatch = (contentHtml || '').match(/<h2[^>]*>Frequently Asked Questions<\/h2>([\s\S]*)$/i);
  if (!faqSectionMatch) return [];
  const faqBody = faqSectionMatch[1];
  const faqs = [];
  const qaRegex = /<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = qaRegex.exec(faqBody)) !== null) {
    const q = m[1].replace(/<[^>]+>/g, '').trim();
    const a = m[2].replace(/<[^>]+>/g, '').trim();
    if (q && a) faqs.push({ q, a });
  }
  return faqs;
}

function countWords(html) {
  const text = (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text ? text.split(' ').length : 0;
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
      "authorRole": coalesce(author->role, "Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi"),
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

function optimizeArticleImg(url, width) {
  if (!url) return 'assets/images/opt/blog_hero-540w.webp';
  if (url.indexOf('cdn.sanity.io/images/') !== -1) {
    const sep = url.indexOf('?') === -1 ? '?' : '&';
    return `${url}${sep}auto=format&w=${width || 640}&q=75&fit=max`;
  }
  const m = url.match(/^assets\/images\/(blog_card_[^.]+)\.(jpg|jpeg|png)$/i);
  if (m) return `assets/images/opt/${m[1]}.webp`;
  const m2 = url.match(/^assets\/images\/(blog_hero|blog_consultation|blog_lifestyle|blog_styling_care|before_after|clinic_interior|lifestyle_water|what_is_hair_patching)\.(jpg|jpeg|png)$/i);
  if (m2) return `assets/images/opt/${m2[1]}-${width >= 720 ? '960w' : '540w'}.webp`;
  const m3 = url.match(/^assets\/images\/(product_lace|service_bonding|service_taping)\.(jpg|webp)$/i);
  if (m3) return `assets/images/opt/${m3[1]}-${width >= 720 ? '720w' : '480w'}.webp`;
  return url;
}

function articleHeroSrcset(url) {
  if (!url || url.indexOf('cdn.sanity.io/images/') === -1) return '';
  return [480, 720, 960].map(w => `${optimizeArticleImg(url, w)} ${w}w`).join(', ');
}
const ARTICLE_HERO_SIZES = '(max-width: 960px) 100vw, 960px';

function renderHtmlTemplate(article, allArticles) {
  const pageTitle = article.seoTitle || `${article.title} | Doctor Comb Delhi`;
  const metaDesc = article.excerpt ? escapeHtmlAttr(article.excerpt) : 'Expert non-surgical hair replacement guide by Doctor Comb Nirman Vihar, Delhi.';
  const pageUrl = `${SANITY_CONFIG.siteUrl}/${article.slug}.html`;
  const imgUrl = article.img.startsWith('http') ? article.img : `${SANITY_CONFIG.siteUrl}/${article.img}`;
  const isoDate = article.isoDate || new Date().toISOString();
  const baseMeta = BASE_ARTICLES.find(b => b.slug === article.slug);
  const keywordsList = article.keywords || (baseMeta && baseMeta.keywords) || ['non-surgical hair patch Delhi', 'hair replacement Delhi NCR', 'Doctor Comb'];

  // Find related articles (exclude current)
  const relatedArticles = allArticles
    .filter(a => a.slug !== article.slug)
    .slice(0, 3);

  const relatedCardsHtml = relatedArticles.map(rel => `
    <a href="${rel.slug}.html" class="guide-related-card" data-category="${(rel.category || '').toLowerCase().replace(/[^a-z0-9]/g, '')}">
      <div class="guide-related-thumb-wrap">
        <img src="${optimizeArticleImg(rel.img, 480)}" alt="${escapeHtmlAttr(rel.title)}" class="guide-related-thumb" width="480" height="270" loading="lazy" decoding="async">
      </div>
      <div class="guide-related-body">
        <div>
          <span class="guide-related-category">${rel.category}</span>
          <h4 class="guide-related-heading">${rel.title}</h4>
        </div>
        <div class="guide-related-footer">
          <span>${rel.readTime || '5 min read'}</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    </a>
  `).join('');

  const { processedHtml, tocItems } = extractTocAndInjectIds(article.content);
  const faqs = extractFaqsFromHtml(processedHtml);
  const wordCount = countWords(processedHtml);

  const tocLinksHtml = tocItems.map((item, idx) => `
    <a href="#${item.id}" class="guide-toc-link${idx === 0 ? ' active' : ''}" data-toc-target="${item.id}">
      <span class="guide-toc-num">${item.num}</span>
      <span>${item.title}</span>
    </a>
  `).join('');

  const sidebarMediaHtml = article.sidebarImg ? `
    <div class="guide-media-card" id="guideMediaCard">
      <div class="guide-media-img-wrap">
        <img src="${optimizeArticleImg(article.sidebarImg, 480)}" alt="${escapeHtmlAttr(article.sidebarCaption || article.title)}" class="guide-media-img" width="480" height="320" loading="lazy" decoding="async" />
      </div>
      ${article.sidebarCaption ? `<p class="guide-media-caption">${article.sidebarCaption}</p>` : ''}
    </div>
  ` : '';

  const proTipText = article.proTip || 'Always choose 100% Remy human hair with a breathable base matched to your scalp type and daily activity.';

  // Build Google Structured Data @graph (BlogPosting + BreadcrumbList + FAQPage)
  const graphNodes = [
    {
      '@type': 'BlogPosting',
      '@id': `${pageUrl}#article`,
      headline: article.title,
      description: article.excerpt || metaDesc,
      image: imgUrl,
      datePublished: isoDate,
      dateModified: isoDate,
      inLanguage: 'en-IN',
      wordCount: wordCount,
      articleSection: article.category || 'Hair Restoration Guide',
      keywords: keywordsList.join(', '),
      author: {
        '@type': 'Person',
        name: article.author || 'Dr. Meera Sharma',
        jobTitle: article.authorRole || 'Chief Hair Specialist',
        worksFor: {
          '@type': 'Organization',
          name: 'Doctor Comb'
        }
      },
      publisher: {
        '@type': 'LocalBusiness',
        name: 'Doctor Comb',
        url: SANITY_CONFIG.siteUrl,
        telephone: '+91-9717114138',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '48, First Floor, Gurudwara Road, Opp. Radhu Palace, West Guru Angad Nagar, Nearest Metro Nirman Vihar',
          addressLocality: 'Delhi',
          postalCode: '110092',
          addressCountry: 'IN'
        },
        logo: {
          '@type': 'ImageObject',
          url: `${SANITY_CONFIG.siteUrl}/assets/brand/Submark.png`
        }
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl
      }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SANITY_CONFIG.siteUrl}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blogs',
          item: `${SANITY_CONFIG.siteUrl}/blogs.html`
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: pageUrl
        }
      ]
    }
  ];

  if (faqs.length > 0) {
    graphNodes.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    });
  }

  const jsonLdString = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphNodes
  }, null, 2);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlAttr(pageTitle)}</title>
  <meta name="description" content="${metaDesc}">
  <meta name="keywords" content="${escapeHtmlAttr(keywordsList.join(', '))}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="${pageUrl}">

  <!-- OpenGraph / Social Meta Tags -->
  <meta property="og:type" content="article">
  <meta property="og:locale" content="en_IN">
  <meta property="og:title" content="${escapeHtmlAttr(pageTitle)}">
  <meta property="og:description" content="${metaDesc}">
  <meta property="og:image" content="${imgUrl}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:site_name" content="Doctor Comb">
  <meta property="article:published_time" content="${isoDate}">
  <meta property="article:modified_time" content="${isoDate}">
  <meta property="article:section" content="${escapeHtmlAttr(article.category || 'Hair Restoration')}">

  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlAttr(pageTitle)}">
  <meta name="twitter:description" content="${metaDesc}">
  <meta name="twitter:image" content="${imgUrl}">

  <!-- Structured Data JSON-LD (Google Rich Results: BlogPosting, BreadcrumbList, FAQPage) -->
  <script type="application/ld+json">
${jsonLdString}
  </script>
  
  <!-- Brand Favicons -->
  <link rel="icon" type="image/png" sizes="32x32" href="favicon.png">
  <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">

  <!-- Preload critical self-hosted font -->
  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/web/manrope-latin.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="assets/fonts/web/lilita-one-latin.woff2" crossorigin>
  ${articleHeroSrcset(article.img) && !/blog_card_/.test(article.img) ? `<link rel="preconnect" href="https://cdn.sanity.io">
  <link rel="preload" as="image" href="${optimizeArticleImg(article.img, 960)}" imagesrcset="${articleHeroSrcset(article.img)}" imagesizes="${ARTICLE_HERO_SIZES}" fetchpriority="high">` : ''}

  <link rel="stylesheet" href="dist/styles.common.min.css?v=perf1">
  <link rel="stylesheet" href="dist/styles.blogs.min.css?v=perf1">
</head>
<body>

  <!-- BIG CRISP NAVBAR -->
  <header class="navbar" id="navbar">
    <div class="container nav-container">
      <a href="index.html" class="nav-logo" aria-label="Doctor Comb">
        <div class="nav-logo-icon">
          <picture>
            <source srcset="assets/brand/submark-96.avif" type="image/avif">
            <source srcset="assets/brand/submark-96.webp" type="image/webp">
            <img src="assets/brand/submark-96.png" alt="Doctor Comb Submark" class="nav-logo-submark" width="40" height="43">
          </picture>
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
        <img src="${optimizeArticleImg(article.img, 960)}"${articleHeroSrcset(article.img) ? ` srcset="${articleHeroSrcset(article.img)}" sizes="${ARTICLE_HERO_SIZES}"` : ''} alt="${escapeHtmlAttr(article.title)}" class="blog-featured-img" width="960" height="536" fetchpriority="high" decoding="sync">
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
                <span class="bio-title">${article.authorRole || 'Chief Hair Specialist & Trichology Consultant • Nirman Vihar, Delhi'}</span>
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
              <picture>
                <source srcset="assets/brand/submark-96.avif" type="image/avif">
                <source srcset="assets/brand/submark-96.webp" type="image/webp">
                <img src="assets/brand/submark-96.png" alt="Doctor Comb Submark" class="nav-logo-submark" width="40" height="43" loading="lazy">
              </picture>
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

  <script defer src="dist/global-components.min.js?v=perf1"></script>
  <script defer src="dist/app.min.js?v=perf3"></script>
  <script defer src="dist/blog-engine.min.js?v=perf1"></script>
</body>
</html>
`;
}

async function runGenerator() {
  console.log('🚀 Starting Doctor Comb Static Blog Generator...');

  // 1. Fetch from Sanity
  const sanityPosts = await fetchSanityPosts();

  // 2. Format Sanity articles (merging SEO metadata from BASE_ARTICLES where available)
  const liveArticles = sanityPosts.map(post => {
    const slug = post.slug || post._id;
    const baseMatch = BASE_ARTICLES.find(b => b.slug === slug);
    const formattedDate = post.date ? new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recent';
    return {
      slug: slug,
      title: post.title,
      seoTitle: baseMatch ? baseMatch.seoTitle : undefined,
      keywords: baseMatch ? baseMatch.keywords : undefined,
      category: post.category || 'Buying Guide',
      date: formattedDate,
      isoDate: post.date || (baseMatch && baseMatch.isoDate) || new Date().toISOString(),
      readTime: post.readTime || (baseMatch && baseMatch.readTime) || '5 min read',
      img: post.img || (baseMatch && baseMatch.img) || 'assets/images/blog_hero.jpg',
      author: post.author || 'Dr. Meera Sharma',
      authorRole: post.authorRole || 'Chief Hair Specialist • Doctor Comb Nirman Vihar, Delhi',
      authorAvatar: (post.author || 'Dr').slice(0, 2),
      excerpt: post.excerpt || (post.title + ' - Read the complete hair restoration guide.'),
      takeaway: post.takeaway || 'Non-surgical hair systems give you instant, natural hair in 45 minutes without surgery.',
      proTip: post.proTip || (baseMatch && baseMatch.proTip) || '',
      sidebarImg: post.sidebarImg || (baseMatch && baseMatch.sidebarImg) || '',
      sidebarCaption: post.sidebarCaption || (baseMatch && baseMatch.sidebarCaption) || '',
      ctaKicker: post.ctaKicker || '',
      ctaTitle: post.ctaTitle || '',
      content: portableTextToHtml(post.body)
    };
  });

  // 3. Merge: use live Sanity articles, and include any BASE_ARTICLES not yet in Sanity
  const liveSlugs = new Set(liveArticles.map(a => a.slug));
  const missingFromSanity = BASE_ARTICLES.filter(b => !liveSlugs.has(b.slug));
  const allArticles = liveArticles.length > 0 ? [...liveArticles, ...missingFromSanity] : BASE_ARTICLES;
  console.log(`📝 Total articles to build: ${allArticles.length}`);

  // 4. Generate standalone .html file for each article
  allArticles.forEach(article => {
    const fileName = `${article.slug}.html`;
    const filePath = path.join(SITE_DIR, fileName);
    const htmlContent = renderHtmlTemplate(article, allArticles);

    fs.writeFileSync(filePath, htmlContent, 'utf8');
    console.log(`  ✓ Generated: ${fileName}`);
  });

  // 4b. Pre-render all articles directly into blogs.html for instantaneous SEO and visual completeness
  const blogsHtmlPath = path.join(SITE_DIR, 'blogs.html');
  if (fs.existsSync(blogsHtmlPath)) {
    let blogsHtml = fs.readFileSync(blogsHtmlPath, 'utf8');
    const cardsHtml = allArticles.map((article, idx) => {
      const rawCat = (article.category || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      let normCat = 'guides';
      if (rawCat.includes('solut') || rawCat.includes('bond') || rawCat.includes('patch')) normCat = 'hair-solutions';
      else if (rawCat.includes('care') || rawCat.includes('style') || rawCat.includes('mainten')) normCat = 'care-tips';
      else normCat = 'guides';

      const imgSrc = optimizeArticleImg(article.img, 480);
      const isSanity = imgSrc.indexOf('cdn.sanity.io/images/') !== -1;
      const srcsetAttr = isSanity
        ? ` srcset="${optimizeArticleImg(article.img, 440)} 440w, ${optimizeArticleImg(article.img, 640)} 640w" sizes="(max-width: 767px) 92vw, 400px"`
        : '';
      const loadAttr = idx === 0
        ? 'loading="eager" fetchpriority="high" decoding="sync"'
        : 'loading="lazy" decoding="async"';

      return `        <!-- Card ${idx + 1}: ${article.title} -->
        <a href="${article.slug}.html" class="editorial-blog-card" data-category="${normCat}" id="blog-card-${article.slug}">
          <div class="editorial-card-media">
            <img src="${imgSrc}"${srcsetAttr} alt="${escapeHtmlAttr(article.title)}" class="editorial-card-img" width="480" height="288" ${loadAttr}>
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

  // 5. Auto-Generate Dynamic sitemap.xml (All core pages + all blog articles)
  const today = new Date().toISOString().split('T')[0];
  const corePages = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/services.html', changefreq: 'weekly', priority: '0.9' },
    { path: '/products.html', changefreq: 'weekly', priority: '0.9' },
    { path: '/blogs.html', changefreq: 'daily', priority: '0.9' },
    { path: '/contact.html', changefreq: 'monthly', priority: '0.8' }
  ];

  const sitemapUrls = [
    ...corePages.map(p => `  <url>
    <loc>${SANITY_CONFIG.siteUrl}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`),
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

  fs.writeFileSync(path.join(SITE_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log('  ✓ Generated: sitemap.xml (core pages + all 12 article URLs)');

  // 6. Auto-Generate robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SANITY_CONFIG.siteUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(SITE_DIR, 'robots.txt'), robotsTxt, 'utf8');
  console.log('  ✓ Generated: robots.txt (pointing crawlers to sitemap.xml)');

  if (process.env.VERCEL || process.argv.includes('--inline-css')) inlineStylesheets();

  console.log('🎉 All standalone blog HTML pages & sitemap generated successfully!');
}

// Inline the minified page stylesheets into each HTML file so first paint never waits on a CSS request.
// Runs only on Vercel (or with --inline-css) so the committed HTML keeps normal <link> tags for local dev.
function inlineStylesheets() {
  const linkRe = /<link rel="stylesheet" href="(dist\/styles\.[a-z]+\.min\.css)(?:\?[^"]*)?">[ \t]*\r?\n?/g;
  let pages = 0;
  for (const file of fs.readdirSync(SITE_DIR).filter(f => f.endsWith('.html'))) {
    const filePath = path.join(SITE_DIR, file);
    const html = fs.readFileSync(filePath, 'utf8');
    const out = html.replace(linkRe, (_, href) => {
      const css = fs.readFileSync(path.join(SITE_DIR, href), 'utf8').replace(/url\(\.\.\//g, 'url(');
      return `<style>${css}</style>\n`;
    });
    if (out !== html) { fs.writeFileSync(filePath, out, 'utf8'); pages++; }
  }
  console.log(`  ✓ Inlined stylesheets into ${pages} pages.`);
}

runGenerator();
