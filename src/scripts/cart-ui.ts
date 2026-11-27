import { formatPrice, variantStyle } from '../data/products';
import { remove, setQty, type ResolvedLine } from './cart';

/** Builds a product thumbnail from the <template id="art-{slug}"> rendered in the layout. */
export function thumb(line: ResolvedLine) {
  const wrap = document.createElement('div');
  wrap.className = 'cart-line_thumb';
  wrap.style.cssText = `${variantStyle(line.variantData)} background-color: ${line.product.bg};`;
  const tpl = document.getElementById(`art-${line.slug}`) as HTMLTemplateElement | null;
  if (tpl) wrap.append(tpl.content.cloneNode(true));
  return wrap;
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

export function renderLines(list: HTMLElement, lines: ResolvedLine[], editable: boolean) {
  list.replaceChildren(
    ...lines.map((line) => {
      const li = el('li', 'cart-line');
      const info = el('div', 'cart-line_info');
      const name = el('a', 'cart-line_name', line.product.name);
      name.href = `/products/${line.slug}`;
      info.append(name, el('p', 'cart-line_variant', line.variantData.name));

      if (editable) {
        const controls = el('div', 'cart-line_controls');
        const qty = el('div', 'qty');
        const dec = el('button', '', '−');
        const inc = el('button', '', '+');
        const out = el('output', '', String(line.qty));
        dec.type = inc.type = 'button';
        dec.setAttribute('aria-label', `Decrease quantity of ${line.product.name}`);
        inc.setAttribute('aria-label', `Increase quantity of ${line.product.name}`);
        out.setAttribute('aria-live', 'polite');
        dec.addEventListener('click', () => setQty(line.key, line.qty - 1));
        inc.addEventListener('click', () => setQty(line.key, line.qty + 1));
        qty.append(dec, out, inc);
        const rm = el('button', 'cart-line_remove', 'Remove');
        rm.type = 'button';
        rm.addEventListener('click', () => remove(line.key));
        controls.append(qty, rm);
        info.append(controls);
      } else {
        info.append(el('p', 'cart-line_variant', `Qty ${line.qty}`));
      }

      li.append(thumb(line), info, el('p', 'cart-line_price', formatPrice(line.total)));
      return li;
    })
  );
}
