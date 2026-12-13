// STATIC° — demo storefront
const PRODUCTS = [
  {
    slug: 'void', name: 'Void Runner 01', price: 180, img: 'img/hero.webp',
    color: 'Bone / Black', tag: 'Drop 03', sizes: [40, 41, 42, 43, 44, 45],
    lede: 'A high-top on a 42 mm sole. Heavy on purpose.',
    long: 'Cut from bone leather with a black rubber shell, a padded collar and a vulcanised 42 mm sole. The toe box is wide, the ankle is locked, and it weighs 480 g per shoe because we did not hollow it out.',
    specs: [['Upper', 'Full grain leather'], ['Sole', 'Vulcanised rubber 42 mm'], ['Lining', 'Recycled mesh'], ['Weight', '480 g / shoe'], ['Made in', 'Cairo, Egypt'], ['Run', '120 pairs']]
  },
  {
    slug: 'concrete', name: 'Concrete Low', price: 150, img: 'img/profile.webp',
    color: 'Bone / Gum', tag: 'Low top', sizes: [40, 41, 42, 43, 44],
    lede: 'The low cut, on a gum sole.',
    long: 'A lower collar, a gum sole and the same leather as the Void. It is the pair you wear when the high-top is too much.',
    specs: [['Upper', 'Full grain leather'], ['Sole', 'Gum rubber 28 mm'], ['Lining', 'Recycled mesh'], ['Weight', '410 g / shoe'], ['Made in', 'Cairo, Egypt'], ['Run', '90 pairs']]
  },
  {
    slug: 'signal', name: 'Signal Hi', price: 165, img: 'img/sole.webp',
    color: 'Black / Acid', tag: 'Hi top', sizes: [41, 42, 43, 44, 45],
    lede: 'Black leather, acid green sole.',
    long: 'The loudest pair in the drop: black upper, acid green midsole, reflective heel tab. Built on the same last as the Void.',
    specs: [['Upper', 'Coated leather'], ['Sole', 'Rubber 40 mm'], ['Lining', 'Recycled mesh'], ['Weight', '465 g / shoe'], ['Made in', 'Cairo, Egypt'], ['Run', '60 pairs']]
  },
  {
    slug: 'ghost', name: 'Ghost Slip', price: 120, img: 'img/night.webp',
    color: 'Grey / Grey', tag: 'Slip on', sizes: [40, 41, 42, 43, 44],
    lede: 'No laces, no logo, nothing to notice.',
    long: 'A laceless slip-on in grey suede with a hidden elastic gusset. The quiet one.',
    specs: [['Upper', 'Suede'], ['Sole', 'Rubber 24 mm'], ['Lining', 'Cotton'], ['Weight', '340 g / shoe'], ['Made in', 'Cairo, Egypt'], ['Run', '80 pairs']]
  }
];

const toast = (m) => {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = m;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 3000);
};

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

let cart = 0;
const cartN = document.getElementById('cartN');
function addToCart(name, qty = 1) {
  cart += qty;
  if (cartN) cartN.textContent = cart;
  toast(name + ' added — demo store, no checkout');
}
document.getElementById('cartBtn')?.addEventListener('click', () => toast('Demo store — the cart is for show'));

const grid = document.getElementById('grid');
if (grid) {
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="item rv d${i % 3}">
      <a class="item-media" href="product.html?p=${p.slug}">
        <img src="${p.img}" alt="${p.name}" loading="${i < 2 ? 'eager' : 'lazy'}">
      </a>
      <div class="item-body">
        <span class="mono">${p.tag} / ${p.color}</span>
        <h3><a href="product.html?p=${p.slug}">${p.name}</a></h3>
        <div class="item-foot">
          <span class="price">$${p.price}</span>
          <button class="mono" data-add="${p.slug}" style="text-decoration:underline">Add</button>
        </div>
      </div>
    </article>`).join('');
  grid.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
    const p = PRODUCTS.find(x => x.slug === b.dataset.add);
    addToCart(p.name);
  });
  grid.querySelectorAll('.rv').forEach(el => io.observe(el));
}

const detail = document.getElementById('detail');
if (detail) {
  const slug = new URLSearchParams(location.search).get('p') || 'void';
  const p = PRODUCTS.find(x => x.slug === slug) || PRODUCTS[0];
  document.title = p.name + ' — STATIC°';
  detail.innerHTML = `
    <div class="d-media">
      <img src="${p.img}" alt="${p.name}">
      <span class="d-badge mono">${p.tag} / ${p.color}</span>
    </div>
    <div class="d-info">
      <nav class="crumbs mono"><a href="index.html">Home</a> / <a href="index.html#shop">Shop</a> / ${p.name}</nav>
      <h1>${p.name}</h1>
      <div class="d-price">$${p.price} <span class="mono">incl. VAT</span></div>
      <p class="d-lede">${p.lede}</p>
      <div class="sizes">
        <span class="mono">Size (EU)</span>
        <div class="size-grid">${p.sizes.map((s, i) => `<button class="size${i === 1 ? ' sel' : ''}">${s}</button>`).join('')}</div>
      </div>
      <div class="d-actions">
        <div class="qty"><button id="minus">−</button><span id="qty">1</span><button id="plus">+</button></div>
        <button class="btn solid" id="add" style="flex:1;justify-content:center">Add to bag</button>
      </div>
      <details open><summary>Details</summary><p>${p.long}</p></details>
      <details><summary>Specs</summary><ul>${p.specs.map(s => `<li><span>${s[0]}</span><b>${s[1]}</b></li>`).join('')}</ul></details>
      <details><summary>Shipping &amp; returns</summary><p>Ships from Cairo in 2–4 days. Free returns inside Egypt for 14 days. Order two sizes if you are between.</p></details>
      <p class="d-note mono">Demo store — no payment, no shipping</p>
    </div>`;
  let q = 1;
  const qtyEl = document.getElementById('qty');
  document.getElementById('plus').onclick = () => { q = Math.min(9, q + 1); qtyEl.textContent = q; };
  document.getElementById('minus').onclick = () => { q = Math.max(1, q - 1); qtyEl.textContent = q; };
  document.getElementById('add').onclick = () => addToCart(p.name, q);
  detail.querySelectorAll('.size').forEach(b => b.onclick = () => {
    detail.querySelectorAll('.size').forEach(x => x.classList.remove('sel'));
    b.classList.add('sel');
  });
}

/* fallback: reveal anything already in view (IO can miss above-the-fold content) */
setTimeout(() => {
  document.querySelectorAll('.rv:not(.in)').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
  });
}, 120);
