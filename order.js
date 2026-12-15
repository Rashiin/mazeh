/* Shared ordering layer: language, cart, plain list, table number (?table=7) and the demo send step. */
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const W = {
  fa: { list: 'فهرست ساده', cart: 'سفارش', close: 'بستن', empty: 'هنوز چیزی انتخاب نکردی.', total: 'جمع', send: 'ارسال به کافه', waiter: 'صدا زدن سالن‌دار', table: (n) => `میز ${n}`, note: 'توضیح برای آشپزخانه', sent: (n) => `سفارش نمونه برای میز ${n} ثبت شد`, came: 'سالن‌دار خبر شد (نمایشی)', more: 'یکی بیشتر', less: 'یکی کمتر', other: 'English', demo: 'این منو نمونه‌کاره و سفارش واقعی ثبت نمی‌شه.' },
  en: { list: 'Plain list', cart: 'Order', close: 'Close', empty: 'Nothing chosen yet.', total: 'Total', send: 'Send to the kitchen', waiter: 'Call a waiter', table: (n) => `Table ${n}`, note: 'Note for the kitchen', sent: (n) => `Demo order placed for table ${n}`, came: 'Waiter called (demo)', more: 'One more', less: 'One fewer', other: 'فارسی', demo: 'This menu is a portfolio demo. No real order is placed.' },
};
export function createMenu({ key, items, cats, words = {}, onLang, onChange }) {
  const q = new URLSearchParams(location.search), root = document.documentElement, table = Math.min(99, Math.max(1, parseInt(q.get('table'), 10) || 7));
  let lang = 'en'; try { lang = localStorage.getItem(`${key}-lang`) || 'en'; } catch {} if (['fa', 'en'].includes(q.get('lang'))) lang = q.get('lang');
  const cart = new Map(), by = Object.fromEntries(items.map((i) => [i.id, i]));
  const M = {
    cart, by, table, get lang() { return lang; },
    num: (n, o) => new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-GB', o).format(n),
    money: (k) => (lang === 'fa' ? `${M.num(Math.round(k))} هزار تومان` : `€${M.num(k / 40, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`),
    t: (k) => words[lang]?.[k] ?? W[lang][k], total: () => [...cart].reduce((s, [k, n]) => s + M.price(k) * n, 0), count: () => [...cart.values()].reduce((a, b) => a + b, 0),
    /* shown prices are whole: 5 thousand tomans, or 10 cents, so every sum on screen adds up */
    price: (k) => { const v = by[k.split('|')[0]].p * ({ s: 0.8, l: 1.3 }[k.split('|')[1]] || 1); return lang === 'fa' ? Math.round(v / 5) * 5 : Math.round(v / 4) * 4; }, label: (k) => { const [id, v] = k.split('|'); return by[id].name[lang] + (v ? `، ${M.t(`size_${v}`)}`.replace('،', lang === 'fa' ? '،' : ',') : ''); },
    add(k, d = 1) { const n = (cart.get(k) || 0) + d; n > 0 ? cart.set(k, n) : cart.delete(k); refresh(); onChange?.(k, d); }, clear() { cart.clear(); refresh(); onChange?.(null, 0); },
    stepper(k) { const s = el('div', 'step'), b = (txt, d, l) => { const x = el('button', '', txt); x.type = 'button'; x.setAttribute('aria-label', `${l}: ${M.label(k)}`); x.onclick = () => M.add(k, d); return x; }; const pm = [b('−', -1, M.t('less')), el('output', '', M.num(cart.get(k) || 0)), b('+', 1, M.t('more'))]; s.append(...(lang === 'fa' ? pm.reverse() : pm)); return s; },
    toast(m) { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastEl.x); toastEl.x = setTimeout(() => toastEl.classList.remove('on'), 2400); },
    openList: () => { draw(); list.showModal(); }, openCart: () => { draw(); bag.showModal(); },
  };
  const sheet = (id) => { const d = el('dialog', 'od'); d.id = id; d.onclick = (e) => { if (e.target === d) d.close(); }; document.body.append(d); return d; };
  const list = sheet('od-list'), bag = sheet('od-bag'), toastEl = el('div', 'od-toast'); toastEl.setAttribute('role', 'status'); document.body.append(toastEl); let note = '';
  const head = (d, title) => { const h = el('div', 'od-h'), x = el('button', '', M.t('close')); x.type = 'button'; x.onclick = () => d.close(); h.append(el('h2', '', title), x); return h; };
  const row = (k, sub) => { const r = el('div', 'od-r'), w = el('div'); w.append(el('b', '', M.label(k)), el('small', '', sub)); r.append(w, M.stepper(k)); return r; };
  function draw() {
    const a = document.activeElement, keep = a?.closest?.('.od') && a.getAttribute('aria-label');
    const L = el('div', 'od-in'); L.append(head(list, M.t('list'))); for (const c in cats) { const its = items.filter((i) => i.cat === c); if (its.length) L.append(el('h3', '', cats[c][lang]), ...its.map((i) => { const r = row(i.id, i.desc[lang]); r.firstChild.append(el('span', 'od-p', M.money(M.price(i.id)))); return r; })); } list.replaceChildren(L);
    const B = el('div', 'od-in'); B.append(head(bag, `${M.t('cart')}، ${M.t('table')(M.num(table))}`.replace('،', lang === 'fa' ? '،' : ',')));
    if (!cart.size) B.append(el('p', 'od-e', M.t('empty')));
    else { B.append(...[...cart].map(([k, n]) => row(k, M.money(M.price(k) * n)))); const s = el('div', 'od-s'); s.append(el('span', '', M.t('total')), el('strong', '', M.money(M.total()))); const i = el('input'); i.id = 'od-note'; i.placeholder = M.t('note'); i.setAttribute('aria-label', M.t('note')); i.value = note; i.oninput = () => (note = i.value); const go = el('button', 'od-go', M.t('send')); go.type = 'button'; go.onclick = () => { bag.close(); note = ''; M.clear(); M.toast(M.t('sent')(M.num(table))); }; B.append(s, i, go); }
    const w = el('button', 'od-w', M.t('waiter')); w.type = 'button'; w.onclick = () => { bag.close(); M.toast(M.t('came')); }; B.append(w, el('p', 'od-n', M.t('demo'))); bag.replaceChildren(B);
    if (keep) [...document.querySelectorAll('.od [aria-label]')].find((x) => x.getAttribute('aria-label') === keep)?.focus();
  }
  function refresh() { if (list.open || bag.open) draw(); document.querySelectorAll('[data-cart]').forEach((b) => { const n = M.count(); b.replaceChildren(document.createTextNode(M.t('cart')), ...(n ? [el('i', '', M.num(n))] : [])); }); }
  function setLang(l) { lang = l; try { localStorage.setItem(`${key}-lang`, l); } catch {} root.lang = l; root.dir = l === 'fa' ? 'rtl' : 'ltr'; document.title = M.t('doc'); document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = M.t(e.dataset.t))); document.querySelectorAll('[data-lang]').forEach((b) => { b.textContent = M.t('other'); b.lang = l === 'fa' ? 'en' : 'fa'; }); document.querySelectorAll('[data-table]').forEach((b) => (b.textContent = M.t('table')(M.num(table)))); refresh(); onLang?.(); }
  M.start = () => { document.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => setLang(lang === 'fa' ? 'en' : 'fa'))); document.querySelectorAll('[data-list]').forEach((b) => (b.onclick = M.openList)); document.querySelectorAll('[data-cart]').forEach((b) => (b.onclick = M.openCart)); setLang(lang); };
  return M;
}
