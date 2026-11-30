/**
 * Homepage content for InspiGlow.
 * Every word and every link below is InspiGlow's own homepage content —
 * the components in src/components/glow/ are only the visual design.
 * Edit text here; the design picks it up automatically.
 */

const G = '/assets/images/glow/';
const T = '/assets/images/glow/thumbs/';

export const brides = {
  handGlance: G + 'bride-hand-glance.webp',
  overheadTikka: G + 'bride-overhead-tikka.webp',
  veilGaze: G + 'bride-veil-gaze.webp',
  veilClosedEyes: G + 'bride-veil-closed-eyes.webp',
  smilingVeil: G + 'bride-smiling-veil.webp',
};
export const bridesSm = {
  handGlance: G + 'bride-hand-glance-sm.webp',
  overheadTikka: G + 'bride-overhead-tikka-sm.webp',
  veilGaze: G + 'bride-veil-gaze-sm.webp',
  veilClosedEyes: G + 'bride-veil-closed-eyes-sm.webp',
  smilingVeil: G + 'bride-smiling-veil-sm.webp',
};

export const logo = { src: G + 'inspiglow-logo-sm.webp', fallback: G + 'inspiglow-logo-sm.png', alt: 'Inspiglow' };

export const phone = { display: '+91 884 045 7977', href: 'tel:+918840457977' };
export const email = 'info@inspiglow.com';

/* ------------------------------------------------------------------ HERO */
export const hero = {
  badge: 'Premium Beauty Experience',
  titleBefore: 'Transform Your',
  titleHighlight: 'Beauty',
  titleAfter: 'Journey',
  description:
    'Discover luxury beauty treatments tailored just for you. From rejuvenating facials to stunning makeovers, experience the art of beauty at its finest.',
  primary: { label: 'Book Appointment', href: '/contact-us' },
  secondary: { label: 'View Services', href: '/services' },
  stat: { value: '500+', label: 'Happy Clients' },
  rating: { stars: '★★★★★', text: '"Amazing service and results!" Based on 200+ reviews' },
  // Arch cards (20 slots). Your 5 bridal photos alternate with existing InspiGlow photos.
  cards: [
    { src: bridesSm.handGlance, title: 'Makeup Studio' },
    { src: T + 'gallery_img_1.webp', title: 'Facial Massage' },
    { src: bridesSm.overheadTikka, title: 'Bridal Radiance Packages' },
    { src: T + 'gallery_img_2.webp', title: 'Body Massage' },
    { src: bridesSm.veilGaze, title: 'Makeup Studio' },
    { src: T + 'gallery_img_3.webp', title: 'Hair Styling' },
    { src: bridesSm.veilClosedEyes, title: 'Bridal Radiance Packages' },
    { src: T + 'main-image-1.webp', title: 'Makeup Studio' },
    { src: bridesSm.smilingVeil, title: 'Bridal Radiance Packages' },
    { src: T + 'gallery_img_5.webp', title: 'Body Polishing' },
    { src: bridesSm.handGlance, title: 'Makeup Studio' },
    { src: T + 'gallery_img_7.webp', title: 'Body Spa' },
    { src: bridesSm.overheadTikka, title: 'Bridal Radiance Packages' },
    { src: T + 'main-image-2.webp', title: 'Hair Care' },
    { src: bridesSm.veilGaze, title: 'Makeup Studio' },
    { src: T + 'gallery_img_4.webp', title: 'Cleanup Services' },
    { src: bridesSm.veilClosedEyes, title: 'Bridal Radiance Packages' },
    { src: T + 'gallery_img_8.webp', title: 'Body Spa' },
    { src: bridesSm.smilingVeil, title: 'Bridal Radiance Packages' },
    { src: T + 'service_img_2.webp', title: 'Facials' },
  ],
};

/* Value strip under the hero */
export const offerings = {
  title: "What We're Offering — For Your Future Services",
  items: [
    { icon: 'fa-user-shield', title: 'Vouchers that dazzle', text: 'Because thoughtful never goes out of style. Perfect for birthdays, weddings, or just because. Share the sparkle and make their day unforgettable.' },
    { icon: 'fa-restroom', title: 'Spa Subscriptions', text: 'Join the inspiglow From soothing massages to glow-boosting facials, enjoy priority bookings and personalized treatments tailored to your vibe.' },
    { icon: 'fa-gift', title: 'Share Your Thoughts', text: 'We’re listening attentively! Assist us in molding the future of InspiGlow. Your viewpoint shines more brilliantly than gold. Let your thoughts sparkle.' },
    { icon: 'fa-comment-dots', title: 'Referral Initiatives', text: 'Invite your friends, earn rewards, and build a circle that radiates self-care and confidence. With every referral, you unlock exclusive perks, and various other great benefits.' },
    { icon: 'fa-heart', title: 'Custom Wellness Kits', text: 'Curated with love, these kits bring the essence of tranquility right to your doorstep. From calming essential oils to glow-boosting skincare and soul-soothing treats.' },
  ],
};

/* ----------------------------------------------------------------- ABOUT */
export const about = {
  tag: 'About InspiGlow',
  title: 'Where Indian Rituals Meet Modern Radiance',
  // Lead statement — rendered large with the scroll word-highlight effect.
  leadBefore: 'At InspiGlow, we don\'t merely offer beauty—we honour timeless Indian self-care rituals, bridal shringar, and soulful hospitality. As a premier',
  leadLink: { label: 'beauty salon in Lucknow', href: '/' },
  leadAfter: ', every drop of herbal oil, soothing champi, and gentle botanical touch invites you back to your most luminous self.',
  paragraphs: [
    'Step into a calm, warm sanctuary in the heart of Lucknow where everyday rush slows down, tension melts away, and your natural glow rises effortlessly.',
    'From kesar-chandan ubtan facials and Ayurvedic scalp nourishment to flawless bridal makeovers and festive mehndi, we unite traditional Indian ingredients with modern studio precision.',
    'Close your eyes, breathe in pure rosewater and sandalwood, and experience warm Indian hospitality crafted entirely around you. Welcome home to InspiGlow.',
  ],
  images: [
    { src: '/assets/images/glow/about-indian-studio.webp', alt: 'InspiGlow luxury Indian beauty salon studio with warm arched mirrors' },
    { src: '/assets/images/glow/about-indian-bridal.webp', alt: 'InspiGlow traditional Indian bridal makeup with maang tikka and kundan jewellery' },
    { src: '/assets/images/glow/about-indian-mehndi.webp', alt: 'InspiGlow bridal mehndi and golden bangles ritual in warm diya light' },
  ],
  stat: { value: 500, suffix: '+', label: 'Happy Clients' },
  ceo: {
    name: 'Akash Mehra',
    role: '(CEO Of Inspiglow Salon)',
    image: '/assets/images/headshot/headshot.webp',
    callText: 'Call For Booking Appointment Details:',
  },
  cta: { label: 'Read More', href: '/about-us' },
};

/* -------------------------------------------------------------- FEATURES */
export const whyChoose = {
  tag: 'Why Choose InspiGlow',
  title: 'The Warmth of an Indian Luxury Salon',
  ledeBefore: 'Where traditional Indian care meets modern studio craft at the',
  ledeLink: { label: 'best beauty salon in Lucknow', href: '/' },
  ledeAfter: ', thoughtfully curated so every guest feels cherished.',
  features: [
    { icon: 'lotus' as const, title: 'Warm Indian Hospitality', text: 'Spotless, soothing suites filled with calm aromas, attentive hosts, and unhurried comfort.' },
    { icon: 'gem' as const, title: 'Bridal & Festive Craft', text: 'Bespoke HD bridal shringar, party glam, and pre-bridal packages at honest prices.' },
    { icon: 'sparkles' as const, title: 'Tailored for Indian Skin & Hair', text: 'Treatments and shade matches crafted for Indian skin undertones, hair textures, and weather.' },
    { icon: 'leaf' as const, title: 'Ayurvedic Botanical Care', text: 'Enriched with saffron, sandalwood, rose, and herbal oils that nourish gently from within.' },
  ],
  images: [
    { src: '/assets/images/glow/why-indian-bride.webp', alt: 'Indian bridal makeup and emerald kundan styling at InspiGlow Lucknow' },
    { src: '/assets/images/glow/why-indian-ritual.webp', alt: 'Ayurvedic herbal oils, rose petals, and jade facial ritual at InspiGlow' },
  ],
  cta: { label: 'Read More', href: '/about-us' },
};

/* Gauge card — uses InspiGlow's own review numbers (500+ clients, 5★, 200+ reviews) */
export const ratingCard = {
  value: '500+',
  label: 'Happy Clients',
  stars: 5,
  quote: '"Amazing service and results!"',
  reviews: 'Based on 200+ reviews',
};

/* --------------------------------------------------------- CATEGORIES */
export const categories = {
  tag: 'Top Categories',
  title: 'Explore Categories',
  items: [
    { icon: '/assets/images/headshot/headshot.webp', title: 'Facials', text: 'Customized for hydration, anti-aging, and radiance.' },
    { icon: '/assets/images/headshot/headshot.webp', title: 'Body Spa', text: 'Complete body revitalization that dissolves tension.' },
    { icon: '/assets/images/headshot/headshot.webp', title: 'Hair Care', text: 'Scalp rituals and restorative treatments.' },
    { icon: '/assets/images/headshot/headshot.webp', title: 'Manicure & Pedicure', text: 'Neat, charming, and elegant nails, consistently.' },
    { icon: '/assets/images/headshot/headshot.webp', title: 'Makeup Studio', text: 'Flawlessly delivering bridal, party, or casual glamour.' },
    { icon: '/assets/images/headshot/headshot.webp', title: 'Waxing Services', text: 'Silky outcomes with mild, organic wax choices.' },
    { icon: '/assets/images/headshot/headshot.webp', title: 'Threading & Tinting', text: 'Define your features with accuracy and flair.' },
    { icon: '/assets/images/headshot/headshot.webp', title: 'Detan & Scrubs', text: 'Eliminate dullness, embrace the radiance.' },
  ],
};

/* ------------------------------------------------------------ SERVICES */
export const services = {
  tag: 'Our Services',
  title: 'Explore Our Signature Services',
  allLink: { label: 'All Services', href: '/services' },
  items: [
    {
      title: 'Herbal Glow Facials', href: '/services/ladies/facials-rituals', image: '/assets/images/service_img_1.jpg',
      sessions: '5 Sessions', clients: '291 Clients', reviews: '240',
      text: 'A plant-based harmony for your skin! Created from time-honored herbal mixtures, this facial hydrates, purifies, and revitalizes your skin’s inherent glow. It\'s similar to giving your face a green smoothie — clean, vibrant, and radiance-boosting.',
    },
    {
      title: 'Ayurvedic Scalp Treatments', href: '/services/gents/hair-treatments/scalp-treatments', image: '/assets/images/service_img_2.jpg',
      sessions: '5 Sessions', clients: '145 Clients', reviews: '98',
      text: 'Soothe your foundation, lift your spirits. Drawing from traditional Indian practices, this treatment enhances circulation, fortifies hair roots, and alleviates tension — all while providing your scalp with herbal oils and the best natural extracts.',
    },
    {
      title: 'Detoxifying Skin Therapies', href: '/services/skin-care-services/cleanup-services', image: '/assets/images/service_img_3.jpg',
      sessions: '5 Sessions', clients: '44 Clients', reviews: '20',
      text: 'Bid farewell to dirt, welcome the shine. Our skin detox treatments softly remove toxins, refine pores, and refresh your skin’s natural brightness. Ideal for city dwellers battling against pollution and monotony.',
    },
    {
      title: 'Natural Peel-Off Masks', href: '/services/body-services/face-pack', image: '/assets/images/service_img_4.jpg',
      sessions: '5 Sessions', clients: '49 Clients', reviews: '38',
      text: 'Strip away the theatrics, uncover the shine. Enriched with components such as charcoal, sandalwood, aloe vera, and rose, our peel-off masks remove dead skin, blackheads, and negativity in a single gratifying motion. New skin, new vitality.',
    },
    {
      title: 'Bridal Radiance Packages', href: '/packages', image: '/assets/images/service_img_5.jpg',
      sessions: '5 Sessions', clients: '621 Clients', reviews: '485',
      text: 'Radiating from yes to I do. This is beyond preparation — it’s a ceremony. Created for future brides, our multi-session package improves skin texture, balances tone, and provides a lasting, radiant glow that continues beyond the wedding day.',
    },
    {
      title: 'Candle Massage Therapy', href: '/services/skin-care-services/massage-services', image: '/assets/images/service_img_6.jpg',
      sessions: '5 Sessions', clients: '257 Clients', reviews: '203',
      text: 'Melt away the day, one drip at a time. Our candle massage therapy uses warm, aromatic oils that nourish your skin while providing a deeply relaxing experience. It’s like a hug for your body, leaving you soft, supple, and utterly serene.',
    },
  ],
  readMore: 'Read More',
};

/* ------------------------------------------------------------- PROCESS */
export const process = {
  tag: '3 Easy Step',
  title: 'How It works?',
  steps: [
    { step: 'STEP - 01', title: 'Reserve It', text: 'Reach out via call, click, or DM to book your self-care session.', image: brides.smilingVeil },
    { step: 'STEP - 02', title: 'Glow Up', textBefore: 'Step in, unwind, and allow our specialists at the', link: { label: 'best beauty parlour in Lucknow', href: '/' }, image: brides.handGlance },
    { step: 'STEP - 03', title: 'Repeat', text: 'Since a single glow session can\'t suffice.', image: brides.overheadTikka },
  ],
};

/* ------------------------------------------------------------- GALLERY */
export const gallery = {
  tag: 'Our Gallery',
  title: "Let's See Our Gallery",
  filters: [
    { label: 'Show All', key: '*' },
    { label: 'Hair Cut', key: 'hair' },
    { label: 'Body Clean', key: 'body' },
    { label: 'Massage', key: 'massage' },
    { label: 'Face Massage', key: 'face' },
  ],
  items: [
    { title: 'Facial Massage', text: 'Experience a soothing facial massage that rejuvenates your skin and promotes relaxation.', image: '/assets/images/gallery_img_1.jpg', cats: ['hair', 'massage'] },
    { title: 'Body Massage', text: 'Experience ultimate relaxation with our therapeutic full body massage, designed to ease tension and rejuvenate your senses.', image: '/assets/images/gallery_img_2.jpg', cats: ['body', 'face'] },
    { title: 'Hair Styling', text: 'Transform your look with our expert hair styling services, from trendy cuts to elegant updos, tailored just for you.', image: '/assets/images/gallery_img_3.jpg', cats: ['hair', 'massage'] },
    { title: 'Cleanup Services', text: 'Keep your spaces spotless with our professional cleanup services, ensuring a clean, healthy, and organized environment.', image: '/assets/images/gallery_img_4.jpg', cats: ['body', 'face'] },
    { title: 'Body Polishing', text: 'Reveal glowing, smooth skin with our luxurious body polishing treatment that exfoliates and rejuvenates your body.', image: '/assets/images/gallery_img_5.jpg', cats: ['hair'] },
    { title: 'Herbal Facial Care', text: 'Nourish your complexion with botanical facial treatments tailored for a luminous, refreshed glow.', image: '/assets/images/gallery_img_1.jpg', cats: ['body', 'massage'] },
  ],
  more: { label: 'Gallery', href: '/gallery' },
};

/* ------------------------------------------------------------ COUNTERS */
export const counters = {
  image: brides.veilGaze,
  items: [
    { value: 378, label: 'Worldwide Clients' },
    { value: 835, label: 'Wellness & Spa' },
    { value: 712, label: 'Happy Customers' },
    { value: 75, label: 'Awards Winner' },
  ],
};

/* ---------------------------------------------------------------- TEAM */
export const team = {
  tag: 'Our Team',
  title: 'Our Experience Specialists',
  members: [
    { name: 'Riya Sharma', role: 'Hair Stylist', image: '/assets/images/headshot/headshot.webp' },
    { name: 'Shrishti Upadhyay', role: 'Sr. Hair Stylist', image: '/assets/images/headshot/headshot.webp' },
    { name: 'Nancy', role: 'Skin Specialist', image: '/assets/images/headshot/headshot.webp' },
  ],
  instagram: 'https://www.instagram.com/inspiglow?utm_source=ig_web_button_share_sheet&igsh=MTV6ZHN1bHFuNWNpaw%3D%3D',
};

/* -------------------------------------------------------- TESTIMONIALS */
export const testimonials = {
  tag: 'our testimonial',
  title: 'What Our Clients Say',
  items: [
    { name: 'Riya M.', role: 'Sr. UX/UI Designer', image: '/assets/images/headshot/headshot.webp', quote: 'My skin has never felt this alive. InspiGlow is not just a salon—it’s therapy with extra sparkle.' },
    { name: 'Tanvi S.', role: 'Software Engineer', image: '/assets/images/headshot/headshot.webp', quote: 'They don’t just clean your pores; they cleanse your energy. I come for the facials, stay for vibe.' },
    { name: 'Mehak K.', role: 'Software Engineer', image: '/assets/images/headshot/headshot.webp', quote: 'Spa memberships are so worth it. I get pampered monthly without breaking the bank!' },
    { name: 'Aisha P.', role: 'Content Writer', image: '/assets/images/headshot/headshot.webp', quote: 'I brought my mom here on her birthday. She cried happy tears. That’s how deeply they care.' },
    { name: 'Pooja R.', role: 'Fashion Stylist', image: '/assets/images/headshot/headshot.webp', quote: 'The bridal radiance package exceeded every expectation. My skin glowed throughout my wedding week!' },
  ],
};

/* ---------------------------------------------------------------- BLOG */
export const blog = {
  tag: 'Our News & Blogs',
  title: 'Read Latest News & Blog',
  author: 'Admin',
  readMore: 'read more',
  emptyTitle: 'Blog Coming Soon',
  emptyText: 'Exciting content is on the way. Check back soon for our latest updates and insights.',
  allLink: { label: 'Blog', href: '/blog' },
};

/* ------------------------------------------------------- ORBIT / BOOKING */
export const booking = {
  tag: 'Book Appointment',
  title: 'Call For Booking Appointment',
  primary: { label: 'Book Appointment', href: '/contact-us' },
  inner: [brides.handGlance, '/assets/images/gallery_img_1.jpg', brides.smilingVeil, '/assets/images/gallery_img_3.jpg'],
  outer: [brides.overheadTikka, '/assets/images/gallery_img_2.jpg', brides.veilGaze, '/assets/images/gallery_img_5.jpg', brides.veilClosedEyes, '/assets/images/banner/main-image-1.jpg'],
  badges: ['Premium Beauty Experience', 'Bridal Radiance Packages'],
};
