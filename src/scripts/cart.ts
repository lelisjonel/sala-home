import { FREE_SHIPPING_AT, getProduct, type Product, type Variant } from '../data/products';

/*
 * Front-end cart. Lives in localStorage (when available) and broadcasts a
 * `cart:change` event so the badge, drawer and checkout stay in sync.
 */

export type CartLine = { slug: string; variant: string; qty: number };
export type ResolvedLine = CartLine & { key: string; product: Product; variantData: Variant; total: number };

const KEY = 'sala-cart';
const MAX_QTY = 10;
let lines: CartLine[] = load();

function load(): CartLine[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((l) => getProduct(l?.slug) && Number.isInteger(l?.qty)) : [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    // Private mode / blocked storage: the cart still works for this page view
  }
  window.dispatchEvent(new CustomEvent('cart:change'));
}

const lineKey = (slug: string, variant: string) => `${slug}:${variant}`;

export function add(slug: string, variant: string, qty = 1) {
  const existing = lines.find((l) => l.slug === slug && l.variant === variant);
  if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty);
  else lines.push({ slug, variant, qty: Math.min(MAX_QTY, qty) });
  save();
}

export function setQty(key: string, qty: number) {
  const line = lines.find((l) => lineKey(l.slug, l.variant) === key);
  if (!line) return;
  if (qty <= 0) lines = lines.filter((l) => l !== line);
  else line.qty = Math.min(MAX_QTY, qty);
  save();
}

export function remove(key: string) {
  setQty(key, 0);
}

export function clear() {
  lines = [];
  save();
}

export function getLines(): ResolvedLine[] {
  return lines.flatMap((l) => {
    const product = getProduct(l.slug);
    const variantData = product?.variants.find((v) => v.id === l.variant) ?? product?.variants[0];
    if (!product || !variantData) return [];
    return [{ ...l, key: lineKey(l.slug, l.variant), product, variantData, total: product.price * l.qty }];
  });
}

export function getTotals() {
  const resolved = getLines();
  const subtotal = resolved.reduce((sum, l) => sum + l.total, 0);
  const count = resolved.reduce((sum, l) => sum + l.qty, 0);
  return { subtotal, count, freeShippingLeft: Math.max(0, FREE_SHIPPING_AT - subtotal) };
}

// Keep tabs in sync
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  lines = load();
  window.dispatchEvent(new CustomEvent('cart:change'));
});
