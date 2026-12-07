import type {
  CollectionName,
  Coupon,
  ExperienceCategory,
  KitBoxOption,
  KitPackagingOption,
  KitSelectableItem,
  Product,
} from '../types/store';
import { IMAGES } from './assets';

export const FREE_SHIPPING_THRESHOLD = 4999;
export const STANDARD_DELIVERY_CHARGE = 199;
export const CUSTOM_KIT_MIN_ITEMS = 3;
export const CUSTOM_KIT_DISCOUNT_RATE = 0.1;

export const AVAILABLE_COUPONS: Record<string, Coupon> = {
  SOIREE10: { code: 'SOIREE10', rate: 0.1, label: '10% Welcome Privilege' },
  WELCOME10: { code: 'WELCOME10', rate: 0.1, label: '10% First Box Privilege' },
};

export const PRODUCTS: Product[] = [
  // --- FEATURED COUPLE KITS ---
  {
    id: 'kit-romantic-evening',
    name: 'The Romantic Evening Kit',
    subtitle: 'Curated for unhurried candlelit nights at home.',
    price: 6490,
    compareAtPrice: 7400,
    category: 'couple-kits',
    collection: 'Couple Kits',
    experienceTag: 'Romantic Evenings',
    featuredKit: true,
    badge: 'Bestseller',
    images: [IMAGES.kitEvening, IMAGES.candleAmber, IMAGES.perfumeOud],
    description:
      'Everything needed to set an unhurried, warm atmosphere for two. Housed in our signature linen keepsake box with a hand-poured sandalwood & fig candle, warm botanical massage oil, Belgian dark chocolate truffles, and a deck of intimate conversation prompts.',
    optionsLabel: 'Candle Scent',
    sizes: ['Standard Box'],
    colors: ['Sandalwood & Fig', 'Damask Rose & Oud'],
    details: [
      '220g hand-poured soy & beeswax candle (45-hour burn)',
      '100ml organic sweet almond & neroli body oil',
      '12-piece artisanal dark cacao & sea salt truffles',
      '50 linen-finish conversation cards for two',
      'Presented in a reusable champagne linen magnetic box',
    ],
    materials: '100% natural soy-beeswax blend, cold-pressed botanical oils, 72% single-origin cacao.',
    care: 'Trim candle wick to 5mm before each lighting. Store truffles in a cool, dry place.',
    shipping: 'Dispatched within 24 hours in plain, unbranded brown corrugated outer packaging.',
  },
  {
    id: 'kit-couple-comfort',
    name: 'The Couple Comfort Kit',
    subtitle: 'Soft textures and calming scents for slow weekend mornings.',
    price: 8990,
    compareAtPrice: 10200,
    category: 'couple-kits',
    collection: 'Couple Kits',
    experienceTag: 'Couple Comfort',
    featuredKit: true,
    badge: 'Most Gifted',
    images: [IMAGES.kitComfort, IMAGES.satinRobe, IMAGES.silkEyeMask],
    description:
      'Designed around physical ease and quiet togetherness. Includes two pure mulberry silk sleep masks, a plush bamboo-cotton lounge throw, chamomile-lavender linen mist, and artisanal loose-leaf botanical infusion.',
    optionsLabel: 'Palette',
    sizes: ['One Size (For Two)'],
    colors: ['Warm Champagne', 'Oatmeal & Ivory'],
    details: [
      '2 x 22-momme Mulberry Silk contoured sleep masks',
      '100ml organic pillow & linen calming mist',
      '1 x Lightweight organic bamboo-cotton couple throw',
      'Loose-leaf chamomile, rosebud & vanilla infusion tin',
      'Includes keepsake ribbon-tied gift box',
    ],
    materials: '6A Grade 22-Momme Mulberry Silk, OEKO-TEX certified bamboo-cotton weave.',
    care: 'Hand wash silk masks gently in cold water with pH-neutral detergent. Air dry flat.',
    shipping: 'Ships nationwide in discreet outer packaging with zero external brand logos.',
  },
  {
    id: 'kit-surprise-night',
    name: 'The Surprise Night Kit',
    subtitle: 'A complete spontaneous celebration in one elegant box.',
    price: 7850,
    category: 'couple-kits',
    collection: 'Couple Kits',
    experienceTag: 'Gifts & Surprises',
    featuredKit: true,
    badge: 'Curator’s Pick',
    images: [IMAGES.kitSurprise, IMAGES.satinSlip, IMAGES.truffleBox],
    description:
      'Created for anniversaries, spontaneous date nights, or thoughtful surprises. Combines a bias-cut champagne satin slip dress, an intimate skin fragrance roller, satin tie ribbon, and gold-dusted hazelnut pralines.',
    optionsLabel: 'Her Slip Shade',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Champagne Pearl', 'Deep Burgundy'],
    details: [
      '1 x Bias-cut silk-touch satin midi slip dress',
      '15ml concentrated skin-scent perfume oil (Amber & Musk)',
      '1 x 2-meter double-faced silk satin ribbon',
      '9-piece artisanal hazelnut & dark chocolate pralines',
      'Complimentary wax-sealed note card',
    ],
    materials: 'Heavyweight 19-momme fluid satin, alcohol-free botanical parfum oil.',
    care: 'Delicate cold hand wash or dry clean recommended for the satin slip.',
    shipping: 'Delivered in plain, privacy-first outer packaging. Billing descriptor appears discreetly.',
  },
  {
    id: 'kit-luxury-experience',
    name: 'The Luxury Experience Kit',
    subtitle: 'Our flagship private-evening trunk for milestone occasions.',
    price: 14500,
    compareAtPrice: 16800,
    category: 'couple-kits',
    collection: 'Couple Kits',
    experienceTag: 'Romantic Evenings',
    featuredKit: true,
    badge: 'Signature Trunk',
    images: [IMAGES.kitLuxury, IMAGES.perfumeNeroli, IMAGES.satinRobe],
    description:
      'Our most comprehensive curated experience. Housed in a bespoke structured vanity trunk, bringing together coordinated evening loungewear for her and him, our full-size Extrait de Parfum, warm massage candle, silk eye masks, and gourmet confections.',
    optionsLabel: 'Palette (Her / Him)',
    sizes: ['S / M', 'M / L', 'L / XL'],
    colors: ['Burgundy & Champagne', 'Espresso & Ivory'],
    details: [
      'Her: Draped Satin Kimono Robe | Him: Modal-Silk Lounge Set',
      '50ml Maison Soirée Extrait de Parfum (Velvet Oud & Bergamot)',
      '180g shea butter & warm vanilla massage oil candle',
      '2 x Mulberry silk sleep masks & Belgian truffle coffret',
      'Structured suede-lined keepsake presentation box',
    ],
    materials: 'Mulberry silk blend, breathable beechwood modal, clean IFRA-certified fragrance oils.',
    care: 'Refer to individual garment care labels inside the keepsake box.',
    shipping: 'Complimentary insured express delivery in plain, unbranded outer packaging.',
  },

  // --- SATIN & SLEEPWEAR ---
  {
    id: 'prod-champagne-slip',
    name: 'Aurelia Bias-Cut Satin Slip',
    subtitle: 'Fluid silhouette with delicate adjustable silk straps.',
    price: 3890,
    category: 'for-her',
    collection: 'Satin & Sleepwear',
    experienceTag: 'Sleepwear & Loungewear',
    images: [IMAGES.satinSlip, IMAGES.satinRobe],
    description:
      'Cut on the bias so the fabric drapes effortlessly over natural curves without clinging. Finished with a subtle cowl neckline and French seams for supreme comfort against bare skin.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Warm Champagne', 'Deep Burgundy', 'Soft Ivory'],
    details: [
      'Bias-cut for fluid, non-restrictive movement',
      'French seam construction prevents skin irritation',
      'Adjustable gold-tone sliders on delicate rouleau straps',
      'Mid-thigh to knee length depending on height',
    ],
    materials: '100% Luxe Viscose Satin (Breathable, natural cellulose fiber with liquid sheen).',
    care: 'Hand wash cold with mild liquid soap. Steam on low heat to restore luster.',
    shipping: 'Dispatched in 24 hours in a discreet, unbranded outer box.',
  },
  {
    id: 'prod-burgundy-robe',
    name: 'Sienna Draped Satin Kimono Robe',
    subtitle: 'Effortless coverage with wide kimono sleeves and waist tie.',
    price: 4490,
    category: 'for-her',
    collection: 'Satin & Sleepwear',
    experienceTag: 'Sleepwear & Loungewear',
    images: [IMAGES.satinRobe, IMAGES.satinSlip],
    description:
      'Designed to be thrown over sleepwear or worn solo during slow evenings. Features internal security ties, deep concealed side pockets, and a weighted sash that stays knotted.',
    sizes: ['XS/S', 'M/L', 'XL'],
    colors: ['Deep Burgundy', 'Warm Champagne'],
    details: [
      'Internal tie closure prevents accidental slipping',
      'Concealed side seam pockets',
      'Wide, relaxed three-quarter kimono sleeves',
      'Generous wrap overlap for comfort and coverage',
    ],
    materials: 'Heavyweight 210 GSM Viscose-Silk Blend Satin.',
    care: 'Dry clean or gentle cold hand wash. Do not wring.',
    shipping: 'Dispatched in 24 hours in discreet, unbranded outer packaging.',
  },
  {
    id: 'prod-mens-lounge-set',
    name: 'Julian Modal & Silk Lounge Set',
    subtitle: 'Tailored relaxed shirt and drawstring trouser for him.',
    price: 4990,
    category: 'for-him',
    collection: 'Satin & Sleepwear',
    experienceTag: 'Couple Comfort',
    images: [IMAGES.mensLounge, IMAGES.kitComfort],
    description:
      'Elevated eveningwear crafted from an ultra-soft micro-modal and mulberry silk blend. Breathable, temperature-regulating, and tailored cleanly enough for late-night drinks on the balcony.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Soft Charcoal', 'Warm Sand', 'Deep Espresso'],
    details: [
      'Camp-collar short sleeve button-down shirt',
      'Relaxed straight-leg trouser with braided cotton drawstring',
      'Mother-of-pearl buttons and tagless neck label',
      'Naturally breathable and wrinkle-resistant',
    ],
    materials: '88% Lenzing Micro-Modal, 12% Mulberry Silk.',
    care: 'Machine wash cold on delicate cycle inside a mesh bag. Line dry.',
    shipping: 'Dispatched in 24 hours in discreet, unbranded outer packaging.',
  },

  // --- LINGERIE & SWIMWEAR ---
  {
    id: 'prod-lace-bralette-set',
    name: 'Celeste French Lace Bralette & Brief',
    subtitle: 'Wire-free scalloped floral lace with soft modal lining.',
    price: 3490,
    category: 'for-her',
    collection: 'Lingerie & Swimwear',
    experienceTag: 'Romantic Evenings',
    images: [IMAGES.laceBralette, IMAGES.satinSlip],
    description:
      'Intimate comfort without rigid underwires or itchy synthetics. Crafted from supple European floral lace lined in breathable organic cotton-modal for an effortless, second-skin feel.',
    sizes: ['32B', '32C', '34B', '34C', '34D', '36B', '36C'],
    colors: ['Muted Rose', 'Deep Burgundy', 'Espresso'],
    details: [
      'Wire-free triangle silhouette with soft elastic underband',
      'Cotton-modal gusset and cup lining for all-night comfort',
      'Matching mid-rise scalloped lace brief included',
      'Rose-gold hypoallergenic hardware',
    ],
    materials: '82% Polyamide, 18% Elastane Lace; 95% Organic Cotton Lining.',
    care: 'Hand wash cold and lay flat to dry to preserve lace elasticity.',
    shipping: 'Packed in tissue inside an unbranded outer carton.',
  },
  {
    id: 'prod-resort-swim',
    name: 'Riviera Sculpted Resort Bikini Set',
    subtitle: 'Minimalist sunlit-ready silhouette for private villa getaways.',
    price: 4290,
    category: 'for-her',
    collection: 'Lingerie & Swimwear',
    experienceTag: 'Sleepwear & Loungewear',
    images: [IMAGES.resortSwim, IMAGES.satinRobe],
    description:
      'Created for private pool villas, spa retreats, and coastal escapes. Double-lined in buttery Italian jersey with subtle gold bar hardware and flattering moderate coverage.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Warm Sand', 'Deep Burgundy', 'Terracotta Rose'],
    details: [
      'Double-lined matte Italian swimwear fabric (non-sheer when wet)',
      'Removable soft bust pads for customizable shaping',
      'High-cut leg with balanced, comfortable rear coverage',
      'Chlorine and saltwater resistant',
    ],
    materials: '78% Recycled Econyl Nylon, 22% Lycra Xtra Life.',
    care: 'Rinse in cool fresh water after swimming. Dry in shade.',
    shipping: 'Dispatched in 24 hours in discreet outer packaging.',
  },

  // --- FRAGRANCES ---
  {
    id: 'prod-perfume-oud',
    name: 'Nuit de Velours Extrait de Parfum',
    subtitle: 'Warm Indian sandalwood, smoked rose, and skin musk (50ml).',
    price: 4650,
    category: 'accessories',
    collection: 'Fragrances',
    experienceTag: 'Fragrance & Sensory',
    images: [IMAGES.perfumeOud, IMAGES.perfumeNeroli],
    description:
      'An intimate, close-to-the-skin fragrance designed to be discovered up close rather than across a crowded room. Opens with pink pepper and bergamot before settling into creamy Mysore sandalwood and velvet rose.',
    sizes: ['50ml', '100ml'],
    colors: ['Signature Glass Flacon'],
    details: [
      '25% pure parfum oil concentration for 10+ hour longevity',
      'Gender-neutral profile designed to be shared by couples',
      'Weighted Italian glass bottle with magnetic walnut cap',
      'IFRA-certified, phthalate-free & cruelty-free',
    ],
    materials: 'Denatured organic grain alcohol, botanical absolutes, fine aroma molecules.',
    care: 'Store away from direct sunlight and extreme heat.',
    shipping: 'Securely cushioned inside plain outer packaging.',
  },
  {
    id: 'prod-perfume-neroli',
    name: 'Aube Blanche Botanical Body Mist',
    subtitle: 'Orange blossom, white tea, and warm ambergris accord (100ml).',
    price: 2890,
    category: 'accessories',
    collection: 'Fragrances',
    experienceTag: 'Fragrance & Sensory',
    images: [IMAGES.perfumeNeroli, IMAGES.perfumeOud],
    description:
      'A soft, luminous scent for skin, hair, and bed linens. Captures the feeling of fresh cotton sheets and morning sunlight after a long evening together.',
    sizes: ['100ml'],
    colors: ['Frosted Glass'],
    details: [
      'Low-alcohol hydrating formula safe for skin, hair, and silk',
      'Notes of Tunisian neroli, white tea leaf, and soft cedar',
      'Fine micro-mist atomizer for even diffusion',
      'Doubles as an intimate bedroom linen spray',
    ],
    materials: 'Botanical hydrosols, glycerin, fine fragrance oil.',
    care: 'Mist lightly from 20cm away onto pulse points or linens.',
    shipping: 'Dispatched within 24 hours in plain packaging.',
  },

  // --- CANDLES & AMBIENCE ---
  {
    id: 'prod-candle-amber',
    name: 'Lueur d’Ambre Massage & Ambience Candle',
    subtitle: 'Melts into a warm, skin-safe botanical massage oil (200g).',
    price: 2290,
    category: 'accessories',
    collection: 'Candles & Ambience',
    experienceTag: 'Fragrance & Sensory',
    images: [IMAGES.candleAmber, IMAGES.massageOil],
    description:
      'Crafted with low-melting-point cosmetic-grade shea butter, jojoba, and sweet almond oil. Light for 20 minutes to fill the room with warm amber and cardamom, then extinguish and pour the warm oil directly onto skin.',
    sizes: ['200g Ceramic Pour Vessel'],
    colors: ['Amber & Cardamom', 'Fig & Cedarwood'],
    details: [
      'Dual-purpose room candle and warm skin massage oil',
      'Ergonomic ceramic spout for controlled, comfortable pouring',
      'Lead-free braided cotton wick for a clean, soot-free flame',
      'Melts just above body temperature—never too hot',
    ],
    materials: 'Organic Shea Butter, Cold-Pressed Jojoba Oil, Soy Wax, Essential Oils.',
    care: 'Always extinguish flame before pouring oil onto skin. Test temperature on wrist first.',
    shipping: 'Dispatched in 24 hours in unbranded outer packaging.',
  },

  // --- COUPLE ACCESSORIES ---
  {
    id: 'prod-massage-oil',
    name: 'Velours Botanical Body & Massage Oil',
    subtitle: 'Silky, non-greasy blend of sweet almond, marula & ylang-ylang.',
    price: 1950,
    category: 'accessories',
    collection: 'Couple Accessories',
    experienceTag: 'Intimate Accessories',
    images: [IMAGES.massageOil, IMAGES.candleAmber],
    description:
      'Formulated for extended glide without heavy residue or stained sheets. Cold-pressed marula and grapeseed oils absorb gradually, leaving skin supple, warm, and subtly scented.',
    sizes: ['120ml Amber Glass Pump'],
    colors: ['Ylang-Ylang & Sandalwood'],
    details: [
      '100% plant-derived, edible-grade carrier oils',
      'Precision drip-free glass treatment pump',
      'Washes easily out of cotton and satin linens',
      'Dermatologically tested, zero mineral oil or silicones',
    ],
    materials: 'Sweet Almond Oil, Grapeseed Oil, Marula Oil, Vitamin E, Pure Essential Oils.',
    care: 'Warm a small amount between palms before applying.',
    shipping: 'Dispatched in 24 hours in plain outer packaging.',
  },
  {
    id: 'prod-silk-eyemask',
    name: 'Duo Mulberry Silk Blindfold & Sleep Masks',
    subtitle: 'Set of two 22-momme cushioned silk masks for sensory play or rest.',
    price: 2490,
    category: 'accessories',
    collection: 'Couple Accessories',
    experienceTag: 'Intimate Accessories',
    images: [IMAGES.silkEyeMask, IMAGES.kitComfort],
    description:
      'Filled with pure silk floss for gentle, zero-pressure darkness. Whether used for uninterrupted morning sleep or heightening touch and scent during an evening together, these masks feel weightless.',
    sizes: ['Set of 2'],
    colors: ['Champagne & Burgundy', 'All Champagne'],
    details: [
      'Includes 1 Champagne and 1 Deep Burgundy silk mask',
      '22-Momme 6A Mulberry silk inside and out',
      'Gentle silk-covered elastic band won’t tangle hair',
      'Presented in a travel silk drawstring pouch',
    ],
    materials: '100% 22-Momme Mulberry Silk shell and silk floss filling.',
    care: 'Hand wash cool with silk-safe wash. Air dry away from sun.',
    shipping: 'Dispatched in 24 hours in discreet outer packaging.',
  },

  // --- ROMANTIC GIFTS ---
  {
    id: 'prod-truffle-box',
    name: 'Artisanal Dark Cacao & Fig Truffle Coffret',
    subtitle: '16 handcrafted single-origin chocolates for sharing (240g).',
    price: 1690,
    category: 'accessories',
    collection: 'Romantic Gifts',
    experienceTag: 'Gifts & Surprises',
    images: [IMAGES.truffleBox, IMAGES.kitSurprise],
    description:
      'Small-batch couverture chocolates made with 70% Idukki single-origin dark cacao. Flavors include roasted hazelnut praline, salted caramel, Himalayan pink salt, and dried fig ganache.',
    sizes: ['16 Pieces (240g)'],
    colors: ['Gold-Embossed Keepsake Box'],
    details: [
      'Crafted fresh in small batches with pure cocoa butter',
      'No hydrogenated fats, artificial essences, or preservatives',
      'Vegetarian (eggless) artisanal formulation',
      'Shelf life of 45 days in cool storage',
    ],
    materials: '70% Single-Origin Dark Chocolate, Roasted Hazelnuts, Heavy Cream, Figs.',
    care: 'Best enjoyed at room temperature (20°C–22°C).',
    shipping: 'Shipped with insulated cooling protection inside plain outer box.',
  },
  {
    id: 'prod-couples-cards',
    name: 'Between Us: 60 Intimate Conversation Cards',
    subtitle: 'Thoughtful prompts to spark laughter, memory, and closeness.',
    price: 1290,
    category: 'accessories',
    collection: 'Romantic Gifts',
    experienceTag: 'Gifts & Surprises',
    images: [IMAGES.couplesCards, IMAGES.kitEvening],
    description:
      'Move beyond the daily routine of schedules and screens. Three curated tiers—Warmth, Curiosity, and Desire—designed to bring couples closer over a glass of wine.',
    sizes: ['60 Gold-Edged Linen Cards'],
    colors: ['Ivory & Burgundy'],
    details: [
      '3 progressive decks: Lighthearted, Deep Connection, Romantic',
      '350 GSM textured cotton card stock with gilt edges',
      'Compact magnetic drawer box fits neatly on a nightstand',
      'Written with relationship therapists and writers',
    ],
    materials: 'FSC-certified textured cotton paper, soy-based inks.',
    care: 'Keep dry in the provided keepsake box.',
    shipping: 'Dispatched in 24 hours in discreet outer packaging.',
  },
];

export const KIT_BUILDER_STEPS: {
  boxes: KitBoxOption[];
  forHer: KitSelectableItem[];
  forHim: KitSelectableItem[];
  fragrances: KitSelectableItem[];
  accessories: KitSelectableItem[];
  packaging: KitPackagingOption[];
} = {
  boxes: [
    {
      id: 'box-linen',
      name: 'Signature Champagne Linen Box',
      desc: 'Magnetic closure keepsake box with grosgrain ribbon.',
      price: 490,
      image: IMAGES.kitComfort,
    },
    {
      id: 'box-burgundy',
      name: 'Deep Burgundy Velvet Keepsake Chest',
      desc: 'Plush velvet-wrapped collector box with brass clasp.',
      price: 890,
      image: IMAGES.kitSurprise,
    },
    {
      id: 'box-trunk',
      name: 'The Heirloom Vanity Trunk',
      desc: 'Structured leatherette & suede-lined weekend vanity case.',
      price: 1690,
      image: IMAGES.kitLuxury,
    },
  ],
  forHer: PRODUCTS.filter((p) => p.category === 'for-her'),
  forHim: [
    ...PRODUCTS.filter((p) => p.category === 'for-him'),
    {
      id: 'him-silk-boxer',
      name: 'Tailored Mulberry Silk Lounge Shorts',
      subtitle: 'Breathable relaxed fit in Soft Charcoal.',
      price: 2290,
      images: [IMAGES.mensLounge],
    },
    {
      id: 'him-cedar-balm',
      name: 'Cedarwood & Bergamot Beard & Skin Elixir',
      subtitle: 'Lightweight nourishing oil for post-shower softness.',
      price: 1490,
      images: [IMAGES.massageOil],
    },
  ],
  fragrances: PRODUCTS.filter(
    (p) => p.collection === 'Fragrances' || p.collection === 'Candles & Ambience',
  ),
  accessories: PRODUCTS.filter(
    (p) => p.collection === 'Couple Accessories' || p.collection === 'Romantic Gifts',
  ),
  packaging: [
    {
      id: 'pack-discreet-classic',
      name: 'Discreet Outer Carton + Silk Tissue Wrap',
      price: 0,
      desc: 'Standard unbranded outer box with ivory tissue inside.',
    },
    {
      id: 'pack-wax-seal',
      name: 'Hand-Pressed Burgundy Wax Seal & Ribbon',
      price: 190,
      desc: 'Finished with satin ribbon and an authentic wax monogram.',
    },
    {
      id: 'pack-dried-florals',
      name: 'Preserved Baby’s Breath & Rosebud Sprig',
      price: 290,
      desc: 'Delicate dried botanical bundle tucked under the ribbon.',
    },
  ],
};

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    id: 'Romantic Evenings',
    title: 'Romantic Evenings',
    desc: 'Warm candlelight, slow music, and unhurried presence.',
    image: IMAGES.catRomantic,
  },
  {
    id: 'Couple Comfort',
    title: 'Couple Comfort',
    desc: 'Breathable silks and soft textures for quiet mornings.',
    image: IMAGES.catComfort,
  },
  {
    id: 'Fragrance & Sensory',
    title: 'Fragrance & Sensory',
    desc: 'Intimate skin scents, massage candles, and botanical oils.',
    image: IMAGES.catFragrance,
  },
  {
    id: 'Sleepwear & Loungewear',
    title: 'Sleepwear & Loungewear',
    desc: 'Fluid bias-cut satins and relaxed modal ensembles.',
    image: IMAGES.catSleepwear,
  },
  {
    id: 'Gifts & Surprises',
    title: 'Gifts & Surprises',
    desc: 'Artisanal chocolates, keepsake cards, and curated boxes.',
    image: IMAGES.catGifts,
  },
  {
    id: 'Intimate Accessories',
    title: 'Intimate Accessories',
    desc: 'Thoughtful details designed to heighten connection.',
    image: IMAGES.catAccessories,
  },
];

export const COLLECTIONS_LIST: Exclude<CollectionName, 'Couple Kits'>[] = [
  'Satin & Sleepwear',
  'Lingerie & Swimwear',
  'Fragrances',
  'Candles & Ambience',
  'Couple Accessories',
  'Romantic Gifts',
];

export const FAQS = [
  {
    q: 'How discreet is the delivery packaging?',
    a: 'Every order is placed inside a plain, unbranded brown corrugated outer shipping box. There are no brand logos, romantic imagery, or itemized product descriptions printed on the exterior shipping label. Inside, your keepsake gift box is wrapped in ivory tissue.',
  },
  {
    q: 'What appears on my bank or card statement?',
    a: 'Transactions are processed under a neutral corporate descriptor so your purchase details remain private.',
  },
  {
    q: 'Can I customize the sizes inside a Couple Kit?',
    a: 'Yes. Both our ready-made kits with apparel and our Build Your Own Kit studio allow you to select separate sizes for her and him.',
  },
  {
    q: 'What is your return and hygiene policy?',
    a: 'Unworn, unwashed sleepwear and loungewear with original tags may be exchanged within 7 days of delivery. For hygiene and safety reasons, opened fragrances, skincare oils, candles, lingerie briefs, and gourmet chocolates are non-returnable unless damaged in transit.',
  },
];

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated December 2026',
    paragraphs: [
      'Maison Soirée respects your personal privacy. We collect only the information strictly necessary to process, pack, and deliver your order discreetly—such as recipient name, delivery address, phone number for courier coordination, and email address.',
      'We never sell, rent, or trade customer contact lists to third-party advertisers. Order histories are stored securely and are never shared with external marketing networks.',
    ],
  },
  shipping: {
    title: 'Shipping, Returns & Refunds',
    updated: 'Updated December 2026',
    paragraphs: [
      'Orders are dispatched within 24–48 business hours across India in plain, unbranded outer packaging. Standard metro delivery takes 2–4 business days; other cities take 4–6 business days.',
      'Unused outer sleepwear and loungewear with intact hygiene seals and tags are eligible for size exchange within 7 days of receipt. Intimate garments, opened personal care oils, candles, perfumes, and perishable chocolates are final sale for hygiene assurance.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Updated December 2026',
    paragraphs: [
      'By accessing and purchasing from Maison Soirée, you confirm that you are at least 18 years of age and legally permitted to purchase adult lifestyle products in your jurisdiction.',
      'All prices are listed in Indian Rupees (INR) inclusive of applicable GST. Product photography is presented faithfully, though natural silk and artisanal batches may exhibit subtle variations.',
    ],
  },
} as const;
