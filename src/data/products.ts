export type Category = 'living' | 'dining' | 'bedroom' | 'lighting' | 'decor';
export type Material = 'oak' | 'walnut' | 'linen' | 'velvet' | 'wool' | 'metal' | 'ceramic';

/** The first variant is the one in the product photo. */
export type Variant = { id: string; name: string; swatch: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  material: Material;
  price: number;
  badge?: 'New' | 'Bestseller' | 'Low stock';
  featured?: boolean;
  /** CSS object-position for the product photo in square-ish crops */
  focus?: string;
  summary: string;
  description: string;
  dimensions: string;
  materials: string;
  variants: Variant[];
};

export const categories: { id: Category; name: string; blurb: string }[] = [
  { id: 'living', name: 'Living', blurb: 'Sofas, lounge chairs and the pieces you gather around.' },
  { id: 'dining', name: 'Dining', blurb: 'Tables and chairs built for long dinners.' },
  { id: 'bedroom', name: 'Bedroom', blurb: 'Quiet frames and bedside essentials.' },
  { id: 'lighting', name: 'Lighting', blurb: 'Warm, low light for the evening.' },
  { id: 'decor', name: 'Decor', blurb: 'Small objects that finish a room.' },
];

export const materials: { id: Material; name: string }[] = [
  { id: 'oak', name: 'Oak' },
  { id: 'walnut', name: 'Walnut' },
  { id: 'linen', name: 'Linen' },
  { id: 'velvet', name: 'Velvet' },
  { id: 'wool', name: 'Wool' },
  { id: 'metal', name: 'Metal' },
  { id: 'ceramic', name: 'Ceramic' },
];

export const products: Product[] = [
  {
    slug: 'alon-lounge-chair',
    name: 'Alon Lounge Chair',
    category: 'living',
    material: 'wool',
    price: 24900,
    badge: 'Bestseller',
    featured: true,
    focus: '50% 60%',
    summary: 'A compact lounge chair with a deep, wrapped seat.',
    description:
      'Named after the Tagalog word for wave, Alon curves around you just enough to make an afternoon disappear. Slim black legs keep it light in a small room.',
    dimensions: 'W 72 × D 76 × H 82 cm · Seat height 42 cm',
    materials: 'Hardwood frame, powder-coated steel legs. Wool-blend cover, removable for dry cleaning.',
    variants: [
      { id: 'mustard', name: 'Mustard', swatch: '#e1a92b' },
      { id: 'oat', name: 'Oat', swatch: '#d9cbb4' },
      { id: 'moss', name: 'Moss', swatch: '#7c8466' },
    ],
  },
  {
    slug: 'bahay-sofa',
    name: 'Bahay Sofa',
    category: 'living',
    material: 'velvet',
    price: 68000,
    badge: 'New',
    featured: true,
    summary: 'A three-seater in deep cotton velvet.',
    description:
      'Bahay is the sofa the whole house ends up on. Clean lines, bolster cushions and a velvet that catches the afternoon light.',
    dimensions: 'W 220 × D 92 × H 80 cm · Seat height 44 cm',
    materials: 'Kiln-dried hardwood frame, solid oak legs. Cotton velvet cover, high-resilience foam cushions.',
    variants: [
      { id: 'forest', name: 'Forest', swatch: '#244b40' },
      { id: 'sand', name: 'Sand', swatch: '#e0d2bc' },
      { id: 'rust', name: 'Rust', swatch: '#a4512f' },
    ],
  },
  {
    slug: 'tala-floor-lamp',
    name: 'Tala Floor Lamp',
    category: 'lighting',
    material: 'metal',
    price: 9800,
    featured: true,
    focus: '50% 20%',
    summary: 'A slim reading lamp with an angled shade.',
    description:
      'Tala means star. Tilt the shade over a reading chair and it throws a focused pool of light exactly where you need it.',
    dimensions: 'Ø 30 × H 152 cm · 2.5 m fabric cord',
    materials: 'Powder-coated steel. E27 bulb, max 40 W (not included).',
    variants: [
      { id: 'slate', name: 'Slate', swatch: '#5d6164' },
      { id: 'black', name: 'Black', swatch: '#2a2826' },
    ],
  },
  {
    slug: 'ulap-pendant',
    name: 'Ulap Pendant',
    category: 'lighting',
    material: 'metal',
    price: 6500,
    focus: '8% 50%',
    summary: 'A simple dome pendant with a soft downlight.',
    description:
      'Ulap, cloud. A matte dome that hangs low over a table or kitchen counter and keeps the glare out of your eyes.',
    dimensions: 'Ø 38 × H 26 cm · 2 m adjustable cord',
    materials: 'Spun aluminium, matte powder coat. E27 bulb, max 40 W.',
    variants: [
      { id: 'white', name: 'White', swatch: '#efede8' },
      { id: 'black', name: 'Black', swatch: '#2a2826' },
    ],
  },
  {
    slug: 'hapag-dining-table',
    name: 'Hapag Dining Table',
    category: 'dining',
    material: 'oak',
    price: 32000,
    badge: 'Bestseller',
    featured: true,
    focus: '50% 70%',
    summary: 'A compact table for four, rounded at the ends.',
    description:
      'Hapag is the old word for the dinner table. A soft oval top and splayed legs that fit a small dining nook without feeling cramped.',
    dimensions: 'W 140 × D 80 × H 75 cm · Seats 4',
    materials: 'Solid oak or walnut, hard-wax oil finish. Ships flat, legs bolt on.',
    variants: [
      { id: 'oak', name: 'Oak', swatch: '#c49a6c' },
      { id: 'walnut', name: 'Walnut', swatch: '#6b4a33' },
    ],
  },
  {
    slug: 'silya-dining-chair',
    name: 'Silya Dining Chair',
    category: 'dining',
    material: 'linen',
    price: 8900,
    summary: 'An upholstered chair on solid oak legs.',
    description:
      'Silya pairs a curved, padded back with a slim oak base. Comfortable enough for dinners that turn into long conversations.',
    dimensions: 'W 50 × D 56 × H 90 cm · Seat height 46 cm',
    materials: 'Solid oak legs, foam seat. Linen-blend cover.',
    variants: [
      { id: 'stone', name: 'Stone', swatch: '#9b9a96' },
      { id: 'oat', name: 'Oat', swatch: '#d8c6a5' },
    ],
  },
  {
    slug: 'banig-rug',
    name: 'Banig Rug',
    category: 'living',
    material: 'wool',
    price: 12500,
    badge: 'Low stock',
    summary: 'A fringed wool rug with a faded heritage pattern.',
    description:
      'Named after the woven banig mat. A soft, low-pile rug with a muted pattern that hides everyday life.',
    dimensions: '200 × 300 cm · 1 cm pile',
    materials: 'Wool and viscose blend. Spot clean or professional wash.',
    variants: [
      { id: 'ivory', name: 'Ivory', swatch: '#e6dfcf' },
      { id: 'sand', name: 'Sand', swatch: '#cdb995' },
    ],
  },
  {
    slug: 'gabi-side-table',
    name: 'Gabi Side Table',
    category: 'bedroom',
    material: 'oak',
    price: 7200,
    featured: true,
    summary: 'An open bedside table with room for books.',
    description: 'Gabi, night, keeps a book, a glass of water and a lamp within reach. That is all a bedside needs.',
    dimensions: 'W 45 × D 35 × H 55 cm',
    materials: 'Solid oak with a natural oil finish. Each grain pattern is unique.',
    variants: [
      { id: 'oak', name: 'Oak', swatch: '#b98c5e' },
      { id: 'walnut', name: 'Walnut', swatch: '#6b4a33' },
    ],
  },
  {
    slug: 'upo-stool',
    name: 'Upo Counter Stool',
    category: 'dining',
    material: 'oak',
    price: 4800,
    summary: 'A light counter stool with a whitewashed finish.',
    description: 'Upo, sit. A simple, sturdy stool for the kitchen counter, light enough to carry with one hand.',
    dimensions: 'W 36 × D 36 × H 65 cm',
    materials: 'Solid oak, whitewashed lacquer.',
    variants: [
      { id: 'whitewash', name: 'Whitewash', swatch: '#dcd6cb' },
      { id: 'natural', name: 'Natural', swatch: '#c49a6c' },
    ],
  },
  {
    slug: 'palayok-vase',
    name: 'Palayok Vase',
    category: 'decor',
    material: 'ceramic',
    price: 2400,
    focus: '50% 70%',
    summary: 'A hand-thrown vase with a matte glaze.',
    description: 'Shaped like the traditional clay pot. Each one is thrown by hand, so no two are exactly the same.',
    dimensions: 'Ø 24 × H 30 cm',
    materials: 'Stoneware, matte glaze. Watertight.',
    variants: [
      { id: 'ivory', name: 'Ivory', swatch: '#efe9dc' },
      { id: 'terracotta', name: 'Terracotta', swatch: '#c06a45' },
    ],
  },
  {
    slug: 'kahon-shelf',
    name: 'Kahon Book Table',
    category: 'living',
    material: 'oak',
    price: 9500,
    summary: 'A side table that slides over the sofa and holds your books.',
    description: 'Kahon, box. Slide the top over the sofa arm for your coffee, and keep the week\'s reading underneath.',
    dimensions: 'W 50 × D 35 × H 60 cm',
    materials: 'Solid oak, joined with dowels. Oil finish.',
    variants: [
      { id: 'oak', name: 'Oak', swatch: '#b98c5e' },
      { id: 'walnut', name: 'Walnut', swatch: '#6b4a33' },
    ],
  },
  {
    slug: 'higa-bed-frame',
    name: 'Higa Bed Frame',
    category: 'bedroom',
    material: 'linen',
    price: 54000,
    badge: 'New',
    focus: '30% 50%',
    summary: 'A low upholstered frame with a soft headboard.',
    description: 'Higa, to lie down. A low, upholstered frame that makes the bedroom feel calm and grounded.',
    dimensions: 'Queen: W 170 × L 215 × H 95 cm · Fits 152 × 203 cm mattress',
    materials: 'Hardwood frame, solid wood slats, oak feet. Washed linen upholstery.',
    variants: [
      { id: 'sand', name: 'Sand', swatch: '#d9c9ad' },
      { id: 'charcoal', name: 'Charcoal', swatch: '#4a4743' },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });
export const formatPrice = (n: number) => peso.format(n);

export const FREE_SHIPPING_AT = 20000;
