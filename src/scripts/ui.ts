import { FREE_SHIPPING_AT, formatPrice } from '../data/products';
import { add, getLines, getTotals } from './cart';
import { renderLines } from './cart-ui';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Cart badge + drawer ---------- */
const drawer = document.querySelector<HTMLDialogElement>('.cart_drawer');

function renderCart() {
  const { count, subtotal, freeShippingLeft } = getTotals();
  document.querySelectorAll('[data-cart-count]').forEach((n) => (n.textContent = String(count)));
  if (!drawer) return;

  const empty = count === 0;
  drawer.querySelector<HTMLElement>('.cart_empty')!.hidden = !empty;
  drawer.querySelector<HTMLElement>('.cart_filled')!.hidden = empty;
  if (empty) return;

  renderLines(drawer.querySelector('.cart_list')!, getLines(), true);
  drawer.querySelector('[data-cart-subtotal]')!.textContent = formatPrice(subtotal);
  drawer.querySelector('[data-shipping-text]')!.textContent = freeShippingLeft
    ? `You're ${formatPrice(freeShippingLeft)} away from free delivery`
    : 'Free delivery unlocked';
  drawer.querySelector<HTMLElement>('[data-shipping-bar]')!.style.transform = `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_AT)})`;
}

export function openCart() {
  if (!drawer || drawer.open) return;
  renderCart();
  drawer.showModal();
}

function closeCart() {
  if (!drawer?.open) return;
  if (reduced) {
    drawer.close();
    return;
  }
  drawer.classList.add('is-closing');
  setTimeout(() => {
    drawer.classList.remove('is-closing');
    drawer.close();
  }, 350);
}

document.querySelectorAll('[data-cart-open]').forEach((b) => b.addEventListener('click', openCart));
drawer?.querySelectorAll('[data-cart-close]').forEach((b) => b.addEventListener('click', closeCart));
drawer?.addEventListener('click', (e) => {
  // Clicking the backdrop (the dialog itself, outside the panel) closes it
  if (e.target === drawer) closeCart();
});
drawer?.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeCart();
});
window.addEventListener('cart:change', renderCart);
renderCart();

/* ---------- Quick add buttons (product cards, shop-the-look) ---------- */
document.addEventListener('click', (e) => {
  const btn = (e.target as Element).closest<HTMLButtonElement>('[data-quick-add]');
  if (!btn) return;
  e.preventDefault();
  add(btn.dataset.slug!, btn.dataset.variant!);
  openCart();
});

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector<HTMLButtonElement>('.nav_toggle');
const menu = document.getElementById('nav-menu');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  menu?.classList.toggle('is-open', open);
});

/* ---------- Scroll reveal ---------- */
if (document.documentElement.classList.contains('js-reveal')) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }),
    { rootMargin: '0px 0px -8% 0px' }
  );
  document.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n));
}
