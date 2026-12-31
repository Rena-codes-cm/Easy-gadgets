import heroCollectionImg from '../assets/images/hero_tech_collection_1798705846710.jpg';
import ancHeadphonesImg from '../assets/images/prod_anc_headphones_1798705846212.jpg';
import titaniumSmartwatchImg from '../assets/images/prod_titanium_smartwatch_1798705846752.jpg';
import smartphoneMagsafeImg from '../assets/images/prod_smartphone_magsafe_1798705846958.jpg';
import deskPeripheralsImg from '../assets/images/prod_desk_peripherals_1798705848619.jpg';
import smartSpeakerLifestyleImg from '../assets/images/prod_smart_speaker_lifestyle_1798705847720.jpg';

export type CategorySlug =
  | 'smartphones-accessories'
  | 'smart-watches'
  | 'audio-headphones'
  | 'computer-accessories'
  | 'smart-gadgets'
  | 'lifestyle-electronics';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: 'New' | 'Bestseller' | 'Sale';
  featured?: boolean;
  stock: number;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageScale?: number;
  shortDescription: string;
  description: string;
  finishes: string[];
  specifications: ProductSpec[];
  highlights: string[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  productPurchased: string;
  quote: string;
  rating: number;
}

export const HERO_IMAGE = {
  src: heroCollectionImg,
  alt: 'Curated Easy Gadgets collection featuring matte wireless headphones, titanium smartwatch, pearl earbuds case, and aluminum phone dock on travertine stone',
};

export const PROMO_IMAGE = {
  src: deskPeripheralsImg,
  alt: 'Minimalist wireless mechanical keyboard and sculpted mouse arranged on a soft ivory studio desk',
};

export const ABOUT_IMAGE = {
  src: smartSpeakerLifestyleImg,
  alt: 'Compact fabric wireless speaker and matte white GaN fast charger in soft natural daylight',
};

export const FREE_SHIPPING_THRESHOLD = 2999;
export const STANDARD_SHIPPING_FEE = 149;

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'smartphones-accessories',
    name: 'Smartphones & Accessories',
    shortName: 'Mobile',
    description: 'Magnetic docks, braided cables, and everyday phone essentials.',
    image: smartphoneMagsafeImg,
    imageAlt: 'Matte charcoal smartphone next to a brushed aluminum magnetic charging stand and braided USB-C cable',
  },
  {
    slug: 'smart-watches',
    name: 'Smart Watches',
    shortName: 'Watches',
    description: 'Precision titanium wearables built for quiet daily tracking.',
    image: titaniumSmartwatchImg,
    imageAlt: 'Brushed titanium minimalist smartwatch with midnight-slate strap on soft ivory surface',
  },
  {
    slug: 'audio-headphones',
    name: 'Audio & Headphones',
    shortName: 'Audio',
    description: 'Balanced studio acoustics and adaptive active noise cancellation.',
    image: ancHeadphonesImg,
    imageAlt: 'Matte graphite over-ear wireless noise-canceling headphones with brushed aluminum hinges',
  },
  {
    slug: 'computer-accessories',
    name: 'Computer Accessories',
    shortName: 'Desk',
    description: 'Tactile keyboards, ergonomic mice, and uncluttered desk tools.',
    image: deskPeripheralsImg,
    imageAlt: 'Ultra-slim wireless mechanical keyboard and sculpted slate-grey wireless mouse',
  },
  {
    slug: 'smart-gadgets',
    name: 'Smart Gadgets',
    shortName: 'Smart Tech',
    description: 'Compact GaN chargers, smart organizers, and travel-ready gear.',
    image: smartSpeakerLifestyleImg,
    imageAlt: 'Compact matte white GaN charger beside a heather-grey portable speaker',
    imagePosition: '68% 65%',
  },
  {
    slug: 'lifestyle-electronics',
    name: 'Lifestyle Electronics',
    shortName: 'Lifestyle',
    description: 'Acoustic speakers and serene home electronics for modern spaces.',
    image: heroCollectionImg,
    imageAlt: 'Warm sunlit travertine table displaying wireless headphones, smartwatch, earbuds, and smartphone dock',
    imagePosition: '58% 62%',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'eg-001',
    slug: 'aura-anc-headphones',
    name: 'Aura Studio ANC Headphones',
    category: 'audio-headphones',
    categoryLabel: 'Audio & Headphones',
    price: 12999,
    originalPrice: 15999,
    rating: 4.8,
    reviewCount: 184,
    badge: 'Bestseller',
    featured: true,
    stock: 14,
    image: ancHeadphonesImg,
    imageAlt: 'Aura Studio ANC wireless over-ear headphones in matte graphite charcoal',
    shortDescription: 'Over-ear wireless headphones with hybrid noise cancellation and 42-hour battery life.',
    description:
      'Engineered for uninterrupted focus at home, in transit, or at your desk. The Aura Studio combines custom 40mm neodymium drivers with machined aluminum hinges and breathable memory-foam ear cushions for effortless all-day listening.',
    finishes: ['Graphite Charcoal', 'Brushed Silver'],
    highlights: [
      'Hybrid Active Noise Cancellation up to 38dB',
      '42 hours of playback on a single USB-C charge',
      'Multipoint Bluetooth 5.3 for seamless device switching',
    ],
    specifications: [
      { label: 'Driver Size', value: '40 mm dynamic neodymium' },
      { label: 'Battery Life', value: '42 hrs (ANC on) · 58 hrs (ANC off)' },
      { label: 'Fast Charge', value: '10 min charge for 5 hrs playback' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 · 3.5 mm AUX · USB-C' },
      { label: 'Weight', value: '248 g' },
      { label: 'Warranty', value: '2 Years Easy Gadgets Care' },
    ],
  },
  {
    id: 'eg-002',
    slug: 'chrono-ti-smartwatch',
    name: 'Chrono Ti Smartwatch 44mm',
    category: 'smart-watches',
    categoryLabel: 'Smart Watches',
    price: 18499,
    originalPrice: 21999,
    rating: 4.9,
    reviewCount: 126,
    badge: 'New',
    featured: true,
    stock: 9,
    image: titaniumSmartwatchImg,
    imageAlt: 'Chrono Ti brushed titanium smartwatch with curved sapphire glass and slate band',
    shortDescription: 'Brushed titanium smartwatch with curved sapphire glass, AMOLED display, and 7-day battery.',
    description:
      'Designed like a classic timepiece with discreet modern intelligence beneath the surface. Chrono Ti tracks sleep rhythm, heart rate variability, and daily activity without distracting notifications interrupting your day.',
    finishes: ['Natural Titanium / Slate', 'Obsidian / Charcoal'],
    highlights: [
      'Grade 5 brushed titanium housing with sapphire glass',
      'Up to 7 days of typical everyday battery life',
      '5 ATM water resistance for swimming and rain',
    ],
    specifications: [
      { label: 'Case Material', value: 'Brushed Titanium, 44 mm' },
      { label: 'Display', value: '1.43" Always-On LTPO AMOLED' },
      { label: 'Water Resistance', value: '5 ATM (50 metres)' },
      { label: 'Battery Life', value: 'Up to 7 days' },
      { label: 'Sensors', value: 'Optical HR, SpO2, Dual-Band GPS' },
      { label: 'Compatibility', value: 'iOS 15+ and Android 10+' },
    ],
  },
  {
    id: 'eg-003',
    slug: 'alloy-magdock-stand',
    name: 'Alloy MagDock 15W Stand',
    category: 'smartphones-accessories',
    categoryLabel: 'Smartphones & Accessories',
    price: 3499,
    originalPrice: 4499,
    rating: 4.7,
    reviewCount: 243,
    badge: 'Sale',
    featured: true,
    stock: 28,
    image: smartphoneMagsafeImg,
    imageAlt: 'Alloy MagDock brushed aluminum magnetic wireless charging stand next to a smartphone',
    shortDescription: 'Weighted anodized aluminum magnetic charging stand with braided 1.5m USB-C cable.',
    description:
      'Keep your phone upright, legible, and consistently charged on your desk or nightstand. Milled from a solid block of recycled aluminum with a micro-suction base, MagDock lets you snap and detach with one hand.',
    finishes: ['Space Grey', 'Warm Silver'],
    highlights: [
      'Qi2-compatible 15W fast magnetic wireless charging',
      'Weighted 380 g aluminum base for one-handed release',
      'Includes matching 1.5m braided nylon USB-C cable',
    ],
    specifications: [
      { label: 'Wireless Output', value: 'Up to 15W (Qi2 / MagSafe ready)' },
      { label: 'Input Port', value: 'USB-C PD 20W+ recommended' },
      { label: 'Material', value: 'CNC-anodized aluminum & silicone pad' },
      { label: 'Cable Included', value: '1.5 m braided USB-C to USB-C' },
      { label: 'Dimensions', value: '118 × 84 × 76 mm' },
      { label: 'Weight', value: '380 g' },
    ],
  },
  {
    id: 'eg-004',
    slug: 'keyframe-75-mechanical-keyboard',
    name: 'Keyframe 75 Wireless Keyboard',
    category: 'computer-accessories',
    categoryLabel: 'Computer Accessories',
    price: 8999,
    originalPrice: 10999,
    rating: 4.8,
    reviewCount: 158,
    badge: 'Bestseller',
    featured: true,
    stock: 11,
    image: deskPeripheralsImg,
    imageAlt: 'Keyframe 75 ultra-slim wireless mechanical keyboard in chalk and matte charcoal',
    imagePosition: '32% 48%',
    shortDescription: 'Low-profile 75% aluminum mechanical keyboard with warm chalk keycaps and tri-mode wireless.',
    description:
      'Compact enough to leave generous room for your mouse while preserving dedicated arrow and function keys. Tuned tactile switches deliver quiet, reassuring feedback suitable for open offices and quiet home desks alike.',
    finishes: ['Chalk / Charcoal', 'All Graphite'],
    highlights: [
      'Tri-mode connectivity: Bluetooth 5.2, 2.4 GHz, USB-C',
      'CNC aluminum low-profile frame with gasket dampening',
      'Hot-swappable low-profile tactile switches',
    ],
    specifications: [
      { label: 'Layout', value: '75% Compact (84 Keys)' },
      { label: 'Switches', value: 'Tactile Low-Profile (Hot-swappable)' },
      { label: 'Battery Capacity', value: '3000 mAh (up to 4 weeks)' },
      { label: 'OS Support', value: 'macOS, Windows, Linux, iPadOS' },
      { label: 'Frame', value: 'Anodized Aluminum' },
      { label: 'Weight', value: '625 g' },
    ],
  },
  {
    id: 'eg-005',
    slug: 'monolith-portable-speaker',
    name: 'Monolith Acoustic Speaker',
    category: 'lifestyle-electronics',
    categoryLabel: 'Lifestyle Electronics',
    price: 6499,
    originalPrice: 7999,
    rating: 4.6,
    reviewCount: 92,
    badge: 'New',
    featured: true,
    stock: 19,
    image: smartSpeakerLifestyleImg,
    imageAlt: 'Monolith cylindrical portable wireless speaker in heather-grey acoustic fabric',
    imagePosition: '34% 48%',
    shortDescription: '360-degree portable Bluetooth speaker wrapped in woven heather-grey acoustic fabric.',
    description:
      'Warm, room-filling sound housed in a quiet architectural cylinder. Monolith pairs crisp aluminum touch controls with a spill-resistant acoustic weave that looks equally natural on a bookshelf or kitchen counter.',
    finishes: ['Heather Grey', 'Stone Black'],
    highlights: [
      'Balanced 360° omnidirectional audio tuning',
      '18-hour battery life with USB-C fast charging',
      'IP67 dust and water resistant woven enclosure',
    ],
    specifications: [
      { label: 'Output Power', value: '24W RMS dual passive radiators' },
      { label: 'Battery Life', value: 'Up to 18 hours' },
      { label: 'Protection', value: 'IP67 dust & splash resistant' },
      { label: 'Stereo Pairing', value: 'Wireless Dual-Unit Stereo Sync' },
      { label: 'Dimensions', value: '176 × 82 mm diameter' },
      { label: 'Weight', value: '540 g' },
    ],
  },
  {
    id: 'eg-006',
    slug: 'volt-65w-gan-charger',
    name: 'Volt 65W Compact GaN Charger',
    category: 'smart-gadgets',
    categoryLabel: 'Smart Gadgets',
    price: 2499,
    originalPrice: 3199,
    rating: 4.9,
    reviewCount: 312,
    badge: 'Sale',
    featured: true,
    stock: 42,
    image: smartSpeakerLifestyleImg,
    imageAlt: 'Volt 65W compact matte white GaN wall charger on soft ivory surface',
    imagePosition: '76% 68%',
    imageScale: 1.18,
    shortDescription: 'Ultra-compact gallium nitride wall charger delivering 65W fast power to laptops and phones.',
    description:
      'One minimalist matte cube to replace every bulky brick in your travel bag. Built with next-generation GaN semiconductors to stay cool and compact while safely powering ultrabooks, tablets, and smartphones at peak efficiency.',
    finishes: ['Matte White', 'Deep Charcoal'],
    highlights: [
      '65W USB-C Power Delivery 3.0 fast charging',
      'Half the footprint of standard laptop adapters',
      'Multi-layer thermal and surge protection',
    ],
    specifications: [
      { label: 'Max Output', value: '65W USB-C PD 3.0 / PPS' },
      { label: 'Input Voltage', value: '100–240V AC (Global travel ready)' },
      { label: 'Technology', value: 'GaN III high-efficiency chipset' },
      { label: 'Dimensions', value: '52 × 36 × 32 mm' },
      { label: 'Weight', value: '98 g' },
      { label: 'Safety', value: 'BIS certified, over-current protection' },
    ],
  },
  {
    id: 'eg-007',
    slug: 'contour-ergo-wireless-mouse',
    name: 'Contour Ergo Wireless Mouse',
    category: 'computer-accessories',
    categoryLabel: 'Computer Accessories',
    price: 3999,
    originalPrice: 4899,
    rating: 4.7,
    reviewCount: 167,
    stock: 22,
    image: deskPeripheralsImg,
    imageAlt: 'Contour ergonomic sculpted slate-grey wireless mouse on soft ivory surface',
    imagePosition: '82% 66%',
    imageScale: 1.22,
    shortDescription: 'Sculpted wireless mouse with precision glass-tracking sensor and whisper-quiet clicks.',
    description:
      'Shaped to follow the natural resting curve of your hand across long work sessions. Switch instantaneously between three paired computers with silent magnetic wheel scrolling and zero lag.',
    finishes: ['Slate Grey', 'Warm Chalk'],
    highlights: [
      '4000 DPI darkfield sensor tracks cleanly on any surface',
      'Connects up to 3 devices simultaneously',
      '70 days of use per USB-C full charge',
    ],
    specifications: [
      { label: 'Sensor Resolution', value: '800–4000 DPI adjustable' },
      { label: 'Scroll Wheel', value: 'Precision machined aluminum' },
      { label: 'Battery Life', value: 'Up to 70 days' },
      { label: 'Connectivity', value: 'Bluetooth 5.2 & 2.4 GHz dongle' },
      { label: 'Weight', value: '112 g' },
    ],
  },
  {
    id: 'eg-008',
    slug: 'weave-usb-c-fast-cable',
    name: 'Weave 100W Braided Cable (2m)',
    category: 'smartphones-accessories',
    categoryLabel: 'Smartphones & Accessories',
    price: 999,
    originalPrice: 1299,
    rating: 4.8,
    reviewCount: 418,
    badge: 'Bestseller',
    stock: 65,
    image: smartphoneMagsafeImg,
    imageAlt: 'Braided woven grey USB-C fast charging cable coiled beside an aluminum dock',
    imagePosition: '36% 78%',
    imageScale: 1.2,
    shortDescription: 'Double-braided nylon USB-C cable with reinforced aluminum housings supporting 100W PD.',
    description:
      'Built to end frayed ends and tangled pockets. Weave combines flexible high-density nylon yarn with laser-welded strain relief collars rated for over 25,000 bends.',
    finishes: ['Ash Grey', 'Charcoal'],
    highlights: [
      'Supports up to 100W (5A) laptop and phone fast charging',
      '25,000+ bend-tested aluminum connector collars',
      '2-metre tangle-free length with silicone cable strap',
    ],
    specifications: [
      { label: 'Connectors', value: 'USB-C to USB-C' },
      { label: 'Max Power', value: '100W PD (20V / 5A)' },
      { label: 'Data Transfer', value: '480 Mbps (USB 2.0)' },
      { label: 'Length', value: '2.0 m' },
      { label: 'Jacket', value: 'Recycled double-braided nylon' },
    ],
  },
  {
    id: 'eg-009',
    slug: 'pebble-air-earbuds',
    name: 'Pebble Air True Wireless Earbuds',
    category: 'audio-headphones',
    categoryLabel: 'Audio & Headphones',
    price: 4999,
    originalPrice: 6499,
    rating: 4.6,
    reviewCount: 205,
    badge: 'Sale',
    stock: 31,
    image: heroCollectionImg,
    imageAlt: 'Pearl white Pebble Air wireless earbuds charging case resting on travertine stone',
    imagePosition: '74% 68%',
    imageScale: 1.25,
    shortDescription: 'Featherlight wireless earbuds with clear vocal mics, ANC, and matte stone charging case.',
    description:
      'Small enough to vanish in a coin pocket yet tuned for natural, unhurried musical detail. Six beamforming microphones isolate your voice cleanly during calls on bustling city streets.',
    finishes: ['Pearl White', 'Matte Stone'],
    highlights: [
      'Adaptive ANC with instant ambient transparency mode',
      '30 hours combined playback with wireless charging case',
      'IPX4 sweat and light-rain resistance',
    ],
    specifications: [
      { label: 'Drivers', value: '11 mm composite diaphragm' },
      { label: 'Battery Life', value: '7.5 hrs buds · 30 hrs with case' },
      { label: 'Charging', value: 'USB-C & Qi wireless case' },
      { label: 'Microphones', value: '6 mics with AI wind reduction' },
      { label: 'Weight', value: '4.4 g per earbud' },
    ],
  },
  {
    id: 'eg-010',
    slug: 'essential-desk-trio',
    name: 'Essential Studio Starter Kit',
    category: 'lifestyle-electronics',
    categoryLabel: 'Lifestyle Electronics',
    price: 16999,
    originalPrice: 20499,
    rating: 4.9,
    reviewCount: 54,
    badge: 'New',
    stock: 7,
    image: heroCollectionImg,
    imageAlt: 'Complete Easy Gadgets studio desk collection on warm travertine stone',
    shortDescription: 'Curated bundle pairing our Aura Headphones, MagDock Stand, and Pebble Air case.',
    description:
      'Upgrade your everyday setup in one thoughtful gesture. Our signature trio brings together studio-grade silence, tidy desk charging, and effortless portability at a meaningful bundle saving.',
    finishes: ['Signature Charcoal'],
    highlights: [
      'Save ₹3,500 compared to purchasing individually',
      'Unified matte anodized color palette across your desk',
      'Arrives in recyclable gift-ready archival packaging',
    ],
    specifications: [
      { label: 'Includes', value: 'Aura ANC · MagDock 15W · Weave Cable' },
      { label: 'Total Savings', value: '₹3,500 off retail price' },
      { label: 'Packaging', value: 'Plastic-free recycled pulp box' },
      { label: 'Warranty', value: '2 Years comprehensive coverage' },
    ],
  },
  {
    id: 'eg-011',
    slug: 'chrono-slate-strap-pack',
    name: 'Chrono Woven & Slate Straps',
    category: 'smart-watches',
    categoryLabel: 'Smart Watches',
    price: 1799,
    originalPrice: 2299,
    rating: 4.5,
    reviewCount: 78,
    stock: 36,
    image: titaniumSmartwatchImg,
    imageAlt: 'Midnight-slate fluoroelastomer smartwatch strap fitted to titanium watch case',
    imagePosition: '28% 42%',
    imageScale: 1.15,
    shortDescription: 'Quick-release 22mm matte fluoroelastomer strap set crafted for Chrono Ti watches.',
    description:
      'Soft, breathable, and resistant to sweat and UV fading. Tool-free spring pins let you swap from workday minimal to weekend workout in under five seconds.',
    finishes: ['Midnight Slate', 'Warm Sand'],
    highlights: [
      'Universal 22mm quick-release stainless pin mechanism',
      'Hypoallergenic velvety fluoroelastomer finish',
      'Brushed titanium-tone pin buckle closure',
    ],
    specifications: [
      { label: 'Lug Width', value: '22 mm universal fit' },
      { label: 'Wrist Range', value: '140 mm – 210 mm' },
      { label: 'Material', value: 'High-density fluoroelastomer' },
      { label: 'Hardware', value: '316L brushed stainless buckle' },
    ],
  },
  {
    id: 'eg-012',
    slug: 'nomad-smart-organizer-hub',
    name: 'Nomad Desk & Audio Hub',
    category: 'smart-gadgets',
    categoryLabel: 'Smart Gadgets',
    price: 7499,
    originalPrice: 8999,
    rating: 4.7,
    reviewCount: 63,
    stock: 15,
    image: deskPeripheralsImg,
    imageAlt: 'Minimalist workspace setup pairing wireless mechanical keyboard and ergonomic mouse',
    shortDescription: 'Complete wireless input pairing tuned for crisp travel-light productivity anywhere.',
    description:
      'Whether working from a quiet café or refining a dedicated home study, the Nomad bundle delivers dependable low-latency typing and sculpted tracking without visual clutter.',
    finishes: ['Chalk / Slate'],
    highlights: [
      'Single USB-C charging standard across both devices',
      'Pairs smoothly across Mac, Windows, and iPad',
      'Compact footprint fits easily inside a 14" sleeve',
    ],
    specifications: [
      { label: 'Contents', value: 'Keyframe 75 · Contour Mouse · Sleeve' },
      { label: 'Wireless Range', value: 'Up to 10 metres' },
      { label: 'Battery Runtime', value: 'Up to 4 weeks combined' },
      { label: 'Warranty', value: '2 Years Easy Gadgets Care' },
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Quality Products',
    description: 'Every gadget is vetted for durable materials, clean acoustics, and reliable everyday longevity.',
  },
  {
    number: '02',
    title: 'Affordable Prices',
    description: 'Direct-to-consumer pricing brings refined industrial design without unnecessary retail markups.',
  },
  {
    number: '03',
    title: 'Secure Shopping',
    description: 'Transparent specifications, honest pricing in INR, and clear policies with zero hidden charges.',
  },
  {
    number: '04',
    title: 'Customer Support',
    description: 'Dedicated product specialists ready to assist with compatibility, setup, and warranty questions.',
  },
  {
    number: '05',
    title: 'Fast Delivery',
    description: 'Dispatched cleanly across major Indian cities with plastic-free protective packaging.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Ananya Nair',
    role: 'Product Designer',
    city: 'Bengaluru',
    productPurchased: 'Aura Studio ANC Headphones',
    quote:
      'I switched from bulkier travel headphones to the Aura Studio three months ago. The clamping pressure stays light through full design sprints, and the matte finish still looks spotless.',
    rating: 5,
  },
  {
    id: 'rev-2',
    name: 'Rohan Deshmukh',
    role: 'Software Engineer',
    city: 'Pune',
    productPurchased: 'Keyframe 75 Wireless Keyboard',
    quote:
      'Finally a minimalist keyboard that looks calm on a warm wood desk and feels crisp to type on all day. Pairing between my work laptop and personal machine takes a single keypress.',
    rating: 5,
  },
  {
    id: 'rev-3',
    name: 'Meera Krishnan',
    role: 'Architect',
    city: 'Kochi',
    productPurchased: 'Chrono Ti Smartwatch 44mm',
    quote:
      'Most smartwatches look loud and sporty. The brushed titanium bezel blends right into studio meetings while quietly keeping track of my runs and charging only once a week.',
    rating: 5,
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, count = 3): Product[] {
  const sameCategory = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
  const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...sameCategory, ...others].slice(0, count);
}
