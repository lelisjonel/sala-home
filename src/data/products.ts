export type Shape =
  | 'lounge-chair'
  | 'sofa'
  | 'floor-lamp'
  | 'pendant'
  | 'dining-table'
  | 'dining-chair'
  | 'rug'
  | 'side-table'
  | 'bench'
  | 'vase'
  | 'shelf'
  | 'bed';

export type Category = 'living' | 'dining' | 'bedroom' | 'lighting' | 'decor';
export type Material = 'oak' | 'walnut' | 'linen' | 'wool' | 'metal' | 'paper' | 'ceramic';

/** main = body / upholstery, wood = frame, accent = small details */
export type Variant = { id: string; name: string; main: string; wood: string; accent: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  material: Material;
  price: number;
  shape: Shape;
  bg: string;
  badge?: 'New' | 'Bestseller' | 'Low stock';
  featured?: boolean;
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
  { id: 'wool', name: 'Wool' },
  { id: 'metal', name: 'Metal' },
  { id: 'paper', name: 'Paper' },
  { id: 'ceramic', name: 'Ceramic' },
];

const OAK = '#c49a6c';
const WALNUT = '#6b4a33';

export const products: Product[] = [
  {
    slug: 'alon-lounge-chair',
    name: 'Alon Lounge Chair',
    category: 'living',
    material: 'oak',
    price: 24900,
    shape: 'lounge-chair',
    bg: '#ebe4d8',
    badge: 'Bestseller',
    featured: true,
    summary: 'A low, deep seat with a gently tilted back.',
    description:
      'Named after the Tagalog word for wave, Alon leans back just enough to make an afternoon disappear. A solid oak frame carries a thick, removable bouclé cushion.',
    dimensions: 'W 78 × D 82 × H 74 cm · Seat height 38 cm',
    materials: 'Solid oak frame, oil finish. Wool-blend bouclé cover, removable for dry cleaning.',
    variants: [
      { id: 'oat', name: 'Oat', main: '#d9cbb4', wood: OAK, accent: '#b9a88c' },
      { id: 'clay', name: 'Clay', main: '#b9714f', wood: OAK, accent: '#93563a' },
      { id: 'moss', name: 'Moss', main: '#7c8466', wood: OAK, accent: '#5f664d' },
    ],
  },
  {
    slug: 'bahay-sofa',
    name: 'Bahay Sofa',
    category: 'living',
    material: 'linen',
    price: 68000,
    shape: 'sofa',
    bg: '#e7e1d6',
    badge: 'New',
    featured: true,
    summary: 'A three-seater with feather-wrapped cushions.',
    description:
      'Bahay is the sofa the whole house ends up on. Deep seats, soft arms and washed linen that only gets better with use.',
    dimensions: 'W 220 × D 95 × H 78 cm · Seat height 42 cm',
    materials: 'Kiln-dried hardwood frame, walnut legs. Washed linen cover, feather-wrapped foam cushions.',
    variants: [
      { id: 'sand', name: 'Sand', main: '#e0d2bc', wood: WALNUT, accent: '#c9b89d' },
      { id: 'olive', name: 'Olive', main: '#6f7350', wood: WALNUT, accent: '#575a3e' },
      { id: 'rust', name: 'Rust', main: '#a4512f', wood: WALNUT, accent: '#843f23' },
    ],
  },
  {
    slug: 'tala-floor-lamp',
    name: 'Tala Floor Lamp',
    category: 'lighting',
    material: 'metal',
    price: 9800,
    shape: 'floor-lamp',
    bg: '#eee8de',
    featured: true,
    summary: 'A slim arc of metal under a linen shade.',
    description:
      'Tala means star. Set it beside a reading chair and it throws a soft pool of light exactly where you need it.',
    dimensions: 'Ø 40 × H 160 cm · 2.5 m fabric cord',
    materials: 'Powder-coated steel, linen shade. E27 bulb, max 40 W (not included).',
    variants: [
      { id: 'brass', name: 'Brass', main: '#efe7da', wood: '#b8925a', accent: '#b8925a' },
      { id: 'black', name: 'Black', main: '#e6dfd3', wood: '#2a2826', accent: '#2a2826' },
    ],
  },
  {
    slug: 'ulap-pendant',
    name: 'Ulap Pendant',
    category: 'lighting',
    material: 'paper',
    price: 6500,
    shape: 'pendant',
    bg: '#ece6dc',
    summary: 'A paper lantern that glows like a cloud.',
    description:
      'Ulap, cloud, is a hand-pleated paper pendant on an oak cap. It softens even the harshest bulb.',
    dimensions: 'Ø 50 × H 46 cm · 2 m adjustable cord',
    materials: 'Rice paper on a bamboo frame, oak cap. E27 bulb, max 25 W.',
    variants: [
      { id: 'ivory', name: 'Ivory', main: '#f3ede2', wood: OAK, accent: '#ddd3c3' },
      { id: 'sand', name: 'Sand', main: '#e2d3bb', wood: OAK, accent: '#c8b697' },
    ],
  },
  {
    slug: 'hapag-dining-table',
    name: 'Hapag Dining Table',
    category: 'dining',
    material: 'oak',
    price: 42000,
    shape: 'dining-table',
    bg: '#e9e3d9',
    badge: 'Bestseller',
    featured: true,
    summary: 'Seats six, made for long dinners.',
    description:
      'Hapag is the old word for the dinner table. Tapered legs and a thick solid top that wears in, not out.',
    dimensions: 'W 200 × D 95 × H 75 cm · Seats 6',
    materials: 'Solid oak or walnut, hard-wax oil finish. Ships flat, legs bolt on.',
    variants: [
      { id: 'oak', name: 'Oak', main: OAK, wood: '#a87f55', accent: '#a87f55' },
      { id: 'walnut', name: 'Walnut', main: WALNUT, wood: '#553a27', accent: '#553a27' },
    ],
  },
  {
    slug: 'silya-dining-chair',
    name: 'Silya Dining Chair',
    category: 'dining',
    material: 'oak',
    price: 8900,
    shape: 'dining-chair',
    bg: '#ede7dd',
    summary: 'A light chair with a woven seat.',
    description:
      'Silya pairs a slim frame with a hand-woven seat, light enough to pull out with one hand.',
    dimensions: 'W 46 × D 50 × H 80 cm · Seat height 45 cm',
    materials: 'Solid oak or walnut frame. Woven paper-cord seat.',
    variants: [
      { id: 'oak', name: 'Oak / Natural', main: '#d8c6a5', wood: OAK, accent: '#bda983' },
      { id: 'walnut', name: 'Walnut / Charcoal', main: '#4a4743', wood: WALNUT, accent: '#36332f' },
    ],
  },
  {
    slug: 'banig-rug',
    name: 'Banig Rug',
    category: 'living',
    material: 'wool',
    price: 12500,
    shape: 'rug',
    bg: '#e8e2d7',
    badge: 'Low stock',
    summary: 'Flat-woven wool with a mat-weave pattern.',
    description:
      'Inspired by the woven banig sleeping mat. Flat-woven wool that is soft underfoot and easy to live with.',
    dimensions: '200 × 300 cm · 1 cm pile',
    materials: '100% wool, hand flat-woven. Spot clean or professional wash.',
    variants: [
      { id: 'natural', name: 'Natural', main: '#e2d5bf', wood: '#c9b89d', accent: '#b9714f' },
      { id: 'moss', name: 'Moss', main: '#7c8466', wood: '#6a7256', accent: '#d9cbb4' },
    ],
  },
  {
    slug: 'gabi-side-table',
    name: 'Gabi Side Table',
    category: 'bedroom',
    material: 'oak',
    price: 7200,
    shape: 'side-table',
    bg: '#ece5da',
    featured: true,
    summary: 'A round pedestal for the bedside.',
    description: 'Gabi, night, keeps a book, a glass of water and a lamp within reach. That is all a bedside needs.',
    dimensions: 'Ø 45 × H 52 cm',
    materials: 'Solid oak or walnut, turned pedestal, oil finish.',
    variants: [
      { id: 'oak', name: 'Oak', main: OAK, wood: '#a87f55', accent: '#a87f55' },
      { id: 'walnut', name: 'Walnut', main: WALNUT, wood: '#553a27', accent: '#553a27' },
    ],
  },
  {
    slug: 'duyan-bench',
    name: 'Duyan Bench',
    category: 'living',
    material: 'oak',
    price: 15800,
    shape: 'bench',
    bg: '#e9e2d6',
    summary: 'A long bench with a soft seat pad.',
    description: 'For the hallway, the foot of the bed, or extra seats at dinner. Duyan does a bit of everything.',
    dimensions: 'W 140 × D 38 × H 45 cm',
    materials: 'Solid oak frame. Linen seat pad with foam core.',
    variants: [
      { id: 'oat', name: 'Oak / Oat', main: '#d9cbb4', wood: OAK, accent: '#b9a88c' },
      { id: 'charcoal', name: 'Walnut / Charcoal', main: '#4a4743', wood: WALNUT, accent: '#36332f' },
    ],
  },
  {
    slug: 'palayok-vase',
    name: 'Palayok Vase',
    category: 'decor',
    material: 'ceramic',
    price: 2400,
    shape: 'vase',
    bg: '#eee7dc',
    summary: 'A hand-thrown vase with a raw clay foot.',
    description: 'Shaped like the traditional clay pot. Each one is thrown by hand, so no two are exactly the same.',
    dimensions: 'Ø 18 × H 30 cm',
    materials: 'Stoneware, matte glaze, unglazed foot. Watertight.',
    variants: [
      { id: 'terracotta', name: 'Terracotta', main: '#c06a45', wood: '#8a6a4a', accent: '#a5583a' },
      { id: 'ash', name: 'Ash', main: '#a39d94', wood: '#8a6a4a', accent: '#8b857c' },
    ],
  },
  {
    slug: 'kahon-shelf',
    name: 'Kahon Shelf',
    category: 'living',
    material: 'walnut',
    price: 19500,
    shape: 'shelf',
    bg: '#e8e1d5',
    summary: 'An open shelf in solid wood.',
    description: 'Kahon, box, is a simple open grid for books, plants and the things you actually want to see.',
    dimensions: 'W 100 × D 35 × H 120 cm',
    materials: 'Solid walnut or oak, joined with dowels. Oil finish.',
    variants: [
      { id: 'walnut', name: 'Walnut', main: WALNUT, wood: WALNUT, accent: '#c06a45' },
      { id: 'oak', name: 'Oak', main: OAK, wood: OAK, accent: '#7c8466' },
    ],
  },
  {
    slug: 'higa-bed-frame',
    name: 'Higa Bed Frame',
    category: 'bedroom',
    material: 'linen',
    price: 54000,
    shape: 'bed',
    bg: '#ebe4d9',
    badge: 'New',
    summary: 'An upholstered frame with a low headboard.',
    description: 'Higa, to lie down. A low, upholstered frame that makes the bedroom feel calm and grounded.',
    dimensions: 'Queen: W 170 × L 215 × H 95 cm · Fits 152 × 203 cm mattress',
    materials: 'Hardwood frame, solid wood slats, walnut feet. Washed linen upholstery.',
    variants: [
      { id: 'sand', name: 'Sand', main: '#e0d2bc', wood: WALNUT, accent: '#c9b89d' },
      { id: 'charcoal', name: 'Charcoal', main: '#4a4743', wood: WALNUT, accent: '#36332f' },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });
export const formatPrice = (n: number) => peso.format(n);

export const FREE_SHIPPING_AT = 20000;

/** Inline CSS vars that colour a ProductArt for a variant. */
export const variantStyle = (v: Variant) => `--c-main: ${v.main}; --c-wood: ${v.wood}; --c-accent: ${v.accent};`;
