import { Product, ProductCategory, SupportTopic, VisualIllustrationKey } from '../types';

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_shopease_banner_1798447666908.jpg';

export interface CategoryMeta {
  name: ProductCategory;
  description: string;
  count: number;
  imageUrl?: string;
  illustrationKey?: VisualIllustrationKey;
}

export const PRODUCTS: Product[] = [
  {
    id: 'meridian-anc-headphones',
    slug: 'meridian-anc-headphones',
    name: 'Meridian Studio Headphones',
    category: 'Audio & Tech',
    price: 229,
    originalPrice: 279,
    rating: 4.9,
    reviewCount: 412,
    shortDescription: 'Adaptive noise-canceling over-ear headphones with 42-hour battery life.',
    description:
      'Engineered with custom 40mm dynamic drivers and brushed aluminum hinges, Meridian Studio Headphones deliver balanced, room-filling acoustics with effortless all-day comfort. Switch seamlessly between laptop and phone with multipoint Bluetooth 5.3, or plug in via lossless USB-C audio.',
    highlights: [
      'Adaptive hybrid active noise cancellation with natural transparency mode',
      'Up to 42 hours playback; 10-minute quick charge adds 5 hours',
      'Memory foam lambskin-alternative cushions for fatigue-free listening',
      'Multipoint Bluetooth 5.3 plus woven USB-C and 3.5mm cables included',
    ],
    specs: [
      { label: 'Drivers', value: '40mm Titanium-Coated Dynamic' },
      { label: 'Battery Life', value: '42 Hours (ANC On)' },
      { label: 'Weight', value: '258 g' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 / USB-C / 3.5mm' },
      { label: 'Warranty', value: '2 Years Limited' },
    ],
    imageUrl: '/src/assets/images/product_audio_headphones_1798447669188.jpg',
    variants: [
      { id: 'charcoal', label: 'Matte Charcoal', hex: '#2f353d' },
      { id: 'silver', label: 'Brushed Silver', hex: '#cbd2da' },
      { id: 'navy', label: 'Slate Navy', hex: '#263850' },
    ],
    stock: 18,
    featured: true,
    bestseller: true,
    onSale: true,
    tag: 'Save $50',
  },
  {
    id: 'solis-classic-watch',
    slug: 'solis-classic-watch',
    name: 'Solis Classic Watch',
    category: 'Fashion & Bags',
    price: 165,
    rating: 4.8,
    reviewCount: 287,
    shortDescription: 'Minimalist 39mm brushed steel watch with sapphire glass and Italian leather strap.',
    description:
      'Clean proportions meet dependable Japanese quartz precision. The Solis Classic pairs a crisp matte-white dial and slender polished hands with a finely stitched navy leather strap that softens beautifully with daily wear.',
    highlights: [
      '316L brushed stainless steel 39mm case with slim 8mm profile',
      'Scratch-resistant flat sapphire crystal with anti-reflective coating',
      'Quick-release vegetable-tanned Italian leather strap',
      '5 ATM water resistance for everyday rain and handwashing',
    ],
    specs: [
      { label: 'Case Diameter', value: '39 mm' },
      { label: 'Movement', value: 'Japanese Miyota Quartz' },
      { label: 'Lens', value: 'Sapphire Crystal' },
      { label: 'Strap Width', value: '20 mm Quick-Release' },
      { label: 'Water Resistance', value: '5 ATM (50 m)' },
    ],
    imageUrl: '/src/assets/images/product_minimal_watch_1798447669018.jpg',
    variants: [
      { id: 'navy-silver', label: 'Navy / Steel', hex: '#1e3557' },
      { id: 'black-silver', label: 'Black / Steel', hex: '#1f2328' },
      { id: 'slate-silver', label: 'Slate / Steel', hex: '#64748b' },
    ],
    stock: 24,
    featured: true,
    bestseller: true,
    tag: 'Best Seller',
  },
  {
    id: 'aura-ceramic-lamp',
    slug: 'aura-ceramic-lamp',
    name: 'Aura Ceramic Table Lamp',
    category: 'Home & Living',
    price: 118,
    originalPrice: 145,
    rating: 4.9,
    reviewCount: 194,
    shortDescription: 'Hand-finished stoneware lamp topped with a warm woven linen drum shade.',
    description:
      'Cast in small batches from matte chalk stoneware, the Aura Table Lamp brings quiet sculptural warmth to bedside tables, consoles, and reading corners. A softly diffused linen shade eliminates glare while a braided textile cord with inline dimmer sets the right mood.',
    highlights: [
      'Tactile unglazed chalk-white stoneware ceramic base',
      'Tailored natural linen drum shade included',
      'Braided cloth power cord with smooth rotary brass dimmer',
      'Includes warm-white 2700K dimmable LED bulb',
    ],
    specs: [
      { label: 'Dimensions', value: '28 cm W × 46 cm H' },
      { label: 'Base Material', value: 'Matte Stoneware Ceramic' },
      { label: 'Shade', value: '100% Woven Linen' },
      { label: 'Socket', value: 'E26 / E27 (LED Included)' },
      { label: 'Cord Length', value: '2.0 m Braided Fabric' },
    ],
    imageUrl: '/src/assets/images/product_ceramic_lamp_1798447669719.jpg',
    variants: [
      { id: 'chalk', label: 'Chalk White', hex: '#ebeae4' },
      { id: 'pebble', label: 'Cool Pebble', hex: '#b6bcc2' },
    ],
    stock: 11,
    featured: true,
    onSale: true,
    tag: 'Limited Run',
  },
  {
    id: 'nomad-waxed-backpack',
    slug: 'nomad-waxed-backpack',
    name: 'Nomad Waxed Backpack',
    category: 'Fashion & Bags',
    price: 139,
    rating: 4.8,
    reviewCount: 356,
    shortDescription: 'Weather-resistant 20L waxed canvas commuter pack with padded 16" laptop sleeve.',
    description:
      'Designed for streamlined daily commutes and weekend flights, the Nomad Backpack pairs heavy-duty water-repellent waxed canvas with full-grain leather touchpoints and matte anodized zippers. Structured internal organization keeps tech, bottles, and notebooks balanced against your back.',
    highlights: [
      '14oz weather-resistant waxed cotton canvas exterior',
      'Suspended padded sleeve fits laptops up to 16 inches',
      'Quick-access front zip organizer and dual stretch bottle pockets',
      'Breathable contoured back panel with luggage pass-through',
    ],
    specs: [
      { label: 'Capacity', value: '20 Liters' },
      { label: 'Dimensions', value: '45 × 30 × 15 cm' },
      { label: 'Laptop Sleeve', value: 'Up to 16"' },
      { label: 'Weight', value: '1.05 kg' },
      { label: 'Material', value: 'Waxed Canvas & Leather' },
    ],
    imageUrl: '/src/assets/images/product_canvas_backpack_1798447669862.jpg',
    variants: [
      { id: 'slate-navy', label: 'Slate Navy', hex: '#34495e' },
      { id: 'obsidian', label: 'Charcoal', hex: '#272a2e' },
      { id: 'stone', label: 'Ash Gray', hex: '#7f8790' },
    ],
    stock: 31,
    featured: true,
    bestseller: true,
  },
  {
    id: 'ember-gooseneck-kettle',
    slug: 'ember-gooseneck-kettle',
    name: 'Ember Gooseneck Kettle',
    category: 'Home & Living',
    price: 149,
    originalPrice: 175,
    rating: 4.9,
    reviewCount: 528,
    shortDescription: 'Precision-pour electric kettle with variable temperature control and walnut handle.',
    description:
      'Brew pour-over coffee and delicate loose-leaf tea with steady control. The counterbalanced walnut handle and tapered gooseneck spout deliver an effortless laminar pour, while the sleek base holds your exact target temperature between 60°C and 100°C for up to 60 minutes.',
    highlights: [
      'To-the-degree temperature control from 140°F to 212°F (60°C–100°C)',
      '1200W rapid-boil heating element inside 304 stainless steel body',
      'Built-in brew stopwatch and 60-minute keep-warm mode',
      'Ergonomic sculpted American walnut handle and lid pull',
    ],
    specs: [
      { label: 'Capacity', value: '0.9 L (30 oz)' },
      { label: 'Power', value: '1200 W / 120V' },
      { label: 'Body', value: 'Powder-Coated Stainless Steel' },
      { label: 'Handle', value: 'Solid Walnut Wood' },
      { label: 'Warranty', value: '2 Years Limited' },
    ],
    imageUrl: '/src/assets/images/product_espresso_kettle_1798447669334.jpg',
    variants: [
      { id: 'matte-black', label: 'Matte Black', hex: '#1e2022' },
      { id: 'arctic-white', label: 'Matte White', hex: '#e9ecef' },
    ],
    stock: 14,
    featured: true,
    bestseller: true,
    onSale: true,
    tag: 'Save $26',
  },
  {
    id: 'cadence-mini-speaker',
    slug: 'cadence-mini-speaker',
    name: 'Cadence Mini Speaker',
    category: 'Audio & Tech',
    price: 89,
    rating: 4.7,
    reviewCount: 168,
    shortDescription: 'Compact anodized aluminum wireless speaker tuned for crisp 360° sound.',
    description:
      'Small enough for a desk corner or weekend tote, Cadence fills bedrooms and patios with surprisingly warm bass and clear vocals. Pair two wirelessly for stereo separation, and carry it worry-free with IP65 dust and splash resistance.',
    highlights: [
      'Precision-machined aluminum grille with passive bass radiator',
      '18-hour battery life with USB-C fast charging',
      'IP65 dust and splash resistant for indoor/outdoor use',
      'True Wireless Stereo pairing when connecting two units',
    ],
    specs: [
      { label: 'Output', value: '16 W RMS Class-D' },
      { label: 'Battery', value: '18 Hours' },
      { label: 'Rating', value: 'IP65 Weather Resistant' },
      { label: 'Dimensions', value: '14 × 7 × 7 cm' },
    ],
    illustrationKey: 'speaker',
    variants: [
      { id: 'cobalt', label: 'Deep Cobalt', hex: '#1d4ed8' },
      { id: 'graphite', label: 'Graphite', hex: '#2e343b' },
      { id: 'silver', label: 'Frost Silver', hex: '#cfd6df' },
    ],
    stock: 42,
    featured: true,
  },
  {
    id: 'tactile-wireless-keyboard',
    slug: 'tactile-wireless-keyboard',
    name: 'Tactile 75% Keyboard',
    category: 'Audio & Tech',
    price: 129,
    rating: 4.8,
    reviewCount: 215,
    shortDescription: 'Low-profile aluminum mechanical keyboard with hot-swappable tactile switches.',
    description:
      'Crafted from a single CNC-milled aluminum frame, this compact 75% mechanical keyboard keeps your mouse close and your desk uncluttered. Enjoy quiet, cushioned typing acoustics and switch effortlessly across up to three Bluetooth devices.',
    highlights: [
      'Compact 75% layout with dedicated arrow and function row',
      'Hot-swappable factory-lubed tactile mechanical switches',
      'Pairs with up to 3 devices across macOS and Windows',
      'Subtle white backlight and matte PBT shine-resistant keycaps',
    ],
    specs: [
      { label: 'Layout', value: '84-Key (75% ANSI)' },
      { label: 'Frame', value: 'Anodized Aluminum' },
      { label: 'Battery', value: 'Up to 180 Hours (Backlight Off)' },
      { label: 'Keycaps', value: 'Double-Shot PBT' },
    ],
    illustrationKey: 'keyboard',
    variants: [
      { id: 'slate', label: 'Slate Gray', hex: '#3e4756' },
      { id: 'frost', label: 'Ice White', hex: '#e5e9f0' },
    ],
    stock: 19,
  },
  {
    id: 'borosilicate-pourover-set',
    slug: 'borosilicate-pourover-set',
    name: 'Verve Glass Pour-Over Set',
    category: 'Home & Living',
    price: 54,
    rating: 4.7,
    reviewCount: 142,
    shortDescription: 'Hand-blown borosilicate glass carafe and dripper with removable walnut collar.',
    description:
      'Elevate morning coffee into a calm ritual. Double-walled heat-resistant borosilicate glass keeps brews warm while staying comfortable to grip, and the crystal-clear carafe showcases every bloom.',
    highlights: [
      'Hand-blown lab-grade borosilicate glass resists thermal shock',
      'Removable natural walnut collar with magnetic clasp',
      'Fits standard #02 paper cone filters',
      'Carafe is dishwasher-safe once collar is removed',
    ],
    specs: [
      { label: 'Capacity', value: '600 ml (2–4 Cups)' },
      { label: 'Material', value: 'Borosilicate Glass & Walnut' },
      { label: 'Height', value: '19.5 cm' },
      { label: 'Included', value: 'Carafe, Dripper, 40 Filters' },
    ],
    illustrationKey: 'pourover',
    variants: [
      { id: 'clear-walnut', label: 'Clear / Walnut', hex: '#7a5438' },
      { id: 'smoke-black', label: 'Smoke / Matte Black', hex: '#374151' },
    ],
    stock: 27,
  },
  {
    id: 'horizon-acetate-sunglasses',
    slug: 'horizon-acetate-sunglasses',
    name: 'Horizon Polarized Shades',
    category: 'Fashion & Bags',
    price: 95,
    originalPrice: 120,
    rating: 4.6,
    reviewCount: 131,
    shortDescription: 'Handcrafted bio-acetate frames with crisp UV400 polarized glass lenses.',
    description:
      'Balanced keyhole bridge geometry suits almost every face shape. Each frame is cut from plant-based cellulose acetate, tumbled for 72 hours for a silky finish, and fitted with glare-cutting polarized lenses.',
    highlights: [
      'Plant-based cellulose acetate frame with five-barrel steel hinges',
      'Polarized CR-39 lenses block 100% UVA/UVB rays',
      'Anti-smudge and scratch-resistant oleophobic coating',
      'Includes hard structured felt travel case and microfiber cloth',
    ],
    specs: [
      { label: 'Lens Width', value: '50 mm' },
      { label: 'Bridge', value: '20 mm' },
      { label: 'Temple Length', value: '145 mm' },
      { label: 'Protection', value: 'UV400 Polarized' },
    ],
    illustrationKey: 'sunglasses',
    variants: [
      { id: 'obsidian', label: 'Gloss Black', hex: '#18181b' },
      { id: 'navy-ink', label: 'Ink Blue', hex: '#1e3a8a' },
    ],
    stock: 22,
    onSale: true,
    tag: 'Save $25',
  },
  {
    id: 'atelier-insulated-tumbler',
    slug: 'atelier-insulated-tumbler',
    name: 'Atelier Insulated Tumbler',
    category: 'Daily Essentials',
    price: 38,
    rating: 4.9,
    reviewCount: 604,
    shortDescription: 'Ceramic-lined vacuum tumbler that keeps coffee hot for 12 hours without metallic taste.',
    description:
      'Say goodbye to tinny travel mugs. The Atelier Tumbler combines triple-wall vacuum insulation with an ultra-smooth interior ceramic coating so espresso, tea, and sparkling water taste just as crisp hours later.',
    highlights: [
      'True Taste ceramic interior coating resists stains and odors',
      '12 hours hot / 24 hours cold double-wall vacuum insulation',
      'Leak-proof 360° sip lid fits standard car cup holders',
      'Scratch-resistant matte powder coat exterior',
    ],
    specs: [
      { label: 'Capacity', value: '470 ml (16 oz)' },
      { label: 'Height', value: '18.2 cm' },
      { label: 'Weight', value: '305 g' },
      { label: 'BPA Free', value: 'Yes, Food-Grade 18/8 Steel' },
    ],
    illustrationKey: 'tumbler',
    variants: [
      { id: 'cobalt', label: 'Cobalt Blue', hex: '#1d4ed8' },
      { id: 'chalk', label: 'Chalk', hex: '#e5e7eb' },
      { id: 'slate', label: 'Slate Black', hex: '#1f2937' },
    ],
    stock: 65,
    bestseller: true,
  },
  {
    id: 'botanica-wash-duo',
    slug: 'botanica-wash-duo',
    name: 'Botanica Hand & Body Duo',
    category: 'Daily Essentials',
    price: 46,
    rating: 4.8,
    reviewCount: 239,
    shortDescription: 'Refillable frosted glass pump bottles filled with cedar, bergamot, and aloe cleansers.',
    description:
      'Formulated without sulfates or synthetic dyes, this gentle botanical duo cleanses softly while leaving skin lightly scented with crisp bergamot peel, eucalyptus, and warm cedarwood. Housed in refillable matte frosted glass designed to sit neatly on the sink.',
    highlights: [
      'Includes 300ml Hand Wash and 300ml Hydrating Body Lotion',
      'Vegan, sulfate-free, paraben-free botanical formula',
      'Subtle natural essential oil aroma of bergamot & cedar',
      'Refillable UV-protective frosted glass vessels',
    ],
    specs: [
      { label: 'Volume', value: '2 × 300 ml' },
      { label: 'Key Notes', value: 'Bergamot, Aloe, Cedarwood' },
      { label: 'Packaging', value: 'Refillable Frosted Glass' },
      { label: 'Origin', value: 'Made in Small Batches' },
    ],
    illustrationKey: 'washset',
    variants: [
      { id: 'cedar', label: 'Cedar & Bergamot', hex: '#475569' },
      { id: 'eucalyptus', label: 'Eucalyptus & Mint', hex: '#3b6b66' },
    ],
    stock: 38,
  },
  {
    id: 'cloud-merino-throw',
    slug: 'cloud-merino-throw',
    name: 'Cloud Merino Throw Blanket',
    category: 'Daily Essentials',
    price: 112,
    originalPrice: 138,
    rating: 4.9,
    reviewCount: 176,
    shortDescription: 'Breathable brushed merino wool blend throw woven with soft hand-knotted fringe.',
    description:
      'Lightweight yet remarkably cozy across all four seasons, the Cloud Merino Throw drapes effortlessly across sofas and reading chairs. Naturally thermoregulating fibers breathe during warmer nights and insulate deeply when temperatures drop.',
    highlights: [
      '65% extra-fine ethically sourced merino wool, 35% organic cotton',
      'Soft brushed herringbone weave with 6cm twisted fringe',
      'Breathable all-season warmth without synthetic static',
      'Generously sized for beds, couches, and evening lounging',
    ],
    specs: [
      { label: 'Dimensions', value: '130 × 180 cm' },
      { label: 'Composition', value: '65% Merino / 35% Cotton' },
      { label: 'Care', value: 'Cold Delicate Wash / Dry Flat' },
      { label: 'Weight', value: '740 g' },
    ],
    illustrationKey: 'throw',
    variants: [
      { id: 'heather-gray', label: 'Heather Gray', hex: '#9ca3af' },
      { id: 'storm-blue', label: 'Storm Blue', hex: '#334e68' },
      { id: 'oat', label: 'Soft Cloud', hex: '#e5e7eb' },
    ],
    stock: 16,
    onSale: true,
    tag: 'Save $26',
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    name: 'Audio & Tech',
    description: 'Headphones, speakers & desk gear',
    count: PRODUCTS.filter((p) => p.category === 'Audio & Tech').length,
    imageUrl: '/src/assets/images/product_audio_headphones_1798447669188.jpg',
  },
  {
    name: 'Home & Living',
    description: 'Lighting, coffee & calm interiors',
    count: PRODUCTS.filter((p) => p.category === 'Home & Living').length,
    imageUrl: '/src/assets/images/product_ceramic_lamp_1798447669719.jpg',
  },
  {
    name: 'Fashion & Bags',
    description: 'Watches, carry goods & eyewear',
    count: PRODUCTS.filter((p) => p.category === 'Fashion & Bags').length,
    imageUrl: '/src/assets/images/product_canvas_backpack_1798447669862.jpg',
  },
  {
    name: 'Daily Essentials',
    description: 'Drinkware, skincare & soft goods',
    count: PRODUCTS.filter((p) => p.category === 'Daily Essentials').length,
    illustrationKey: 'tumbler',
  },
];

export const SUPPORT_CONTENT: Record<
  SupportTopic,
  { title: string; subtitle: string; sections: Array<{ heading: string; body: string }> }
> = {
  about: {
    title: 'About ShopEase',
    subtitle: 'Thoughtfully chosen objects built to simplify everyday living.',
    sections: [
      {
        heading: 'Our Approach',
        body: 'ShopEase brings together dependable audio gear, quiet home accents, versatile carry goods, and daily essentials under one calm roof. Every item in our catalog is selected for longevity, clean ergonomics, and honest materials rather than seasonal hype.',
      },
      {
        heading: 'Design & Quality Standards',
        body: 'We partner with independent workshops and small-batch makers committed to repairable hardware, responsible sourcing, and minimal recyclable packaging.',
      },
    ],
  },
  shipping: {
    title: 'Shipping & Delivery',
    subtitle: 'Fast, carbon-neutral dispatch across all domestic orders.',
    sections: [
      {
        heading: 'Standard Shipping',
        body: 'Free on orders of $75 or more ($8.99 flat rate below $75). Orders placed before 2:00 PM ship the same business day and arrive within 3–5 business days.',
      },
      {
        heading: 'Express Shipping',
        body: 'Need it sooner? Select Express Shipping at checkout for $14.99 to receive guaranteed 1–2 business day courier delivery with full tracking.',
      },
    ],
  },
  returns: {
    title: 'Returns & Warranty',
    subtitle: 'Try your purchase at home with 30-day hassle-free returns.',
    sections: [
      {
        heading: '30-Day Easy Returns',
        body: 'If something is not the right fit, return it unused in its original packaging within 30 days of delivery for a full refund or instant exchange.',
      },
      {
        heading: '2-Year Hardware Coverage',
        body: 'All audio and electric kitchenware products carry a 2-year warranty covering manufacturing defects and normal functional wear.',
      },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Quick answers about orders, promo codes, and this demo store.',
    sections: [
      {
        heading: 'Are real payments charged at checkout?',
        body: 'No. ShopEase is a complete working storefront demonstration. Orders placed at checkout are stored locally in your browser so you can review them in Account → Order History.',
      },
      {
        heading: 'How do I apply a discount code?',
        body: 'Open your Shopping Cart and enter SAVE15 (15% off) or WELCOME10 (10% off) in the Promo Code box before checking out.',
      },
      {
        heading: 'Is my cart saved if I refresh the page?',
        body: 'Yes. Your shopping cart, wishlist, customer preferences, and order receipts are automatically saved in localStorage.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Your browsing data stays strictly in your own browser.',
    sections: [
      {
        heading: 'Local Browser Storage',
        body: 'ShopEase saves cart items, wishlist selections, optional shipping details, and demo order confirmations directly in your browser using localStorage. No external analytics trackers or payment processors are connected.',
      },
      {
        heading: 'Clearing Your Data',
        body: 'You can clear your saved profile, cart, or order history anytime directly from your Account view or browser settings.',
      },
    ],
  },
  contact: {
    title: 'Contact Customer Care',
    subtitle: 'Friendly human support Monday through Friday.',
    sections: [
      {
        heading: 'Direct Support',
        body: 'Email us at support@shopease.example or call +1 (800) 555-0194 between 9:00 AM and 6:00 PM EST. Average email reply time is under 4 business hours.',
      },
      {
        heading: 'Showroom & Fulfillment Studio',
        body: '410 Mercer Avenue, Suite 300, Portland, OR 97209, United States.',
      },
    ],
  },
};
