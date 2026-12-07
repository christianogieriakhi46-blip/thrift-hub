/* =========================================================
   THRIFTHUB CART PAGE
   - needs products.js (the product list) loaded first
   - the cart is saved in the browser as a list of product ids
     (an item added twice appears twice), the same way every
     other page saves it, so all the pages stay in sync.
   ========================================================= */

const FREE_SHIPPING_OVER = 15000;   // ₦ - matches the "Free shipping" bar at the top
const SHIPPING_FEE = 1000;          // ₦ - charged when the order is below that amount
const MAX_QTY = 10;

const CATALOG = new Map([...PRODUCTS, ...BUNDLE_ITEMS].map(p => [p.id, p]));

/* ---------- safe storage ---------- */
const store = {
    get(key, fallback) {
        try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : fallback; }
        catch (e) { return fallback; }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    }
};

const naira = n => '₦' + Math.round(n).toLocaleString('en-NG');
const $ = id => document.getElementById(id);

/* ---------- cart <-> storage ---------- */
// quantities by product id, in the order items were first added
let qty = new Map();
store.get('thrifthubCart', []).forEach(raw => {
    const id = Number(raw);
    if (CATALOG.has(id)) qty.set(id, Math.min(MAX_QTY, (qty.get(id) || 0) + 1));
});

const wishlist = new Set(store.get('thrifthubWishlist', []));

function save() {
    const flat = [];
    qty.forEach((n, id) => { for (let i = 0; i < n; i++) flat.push(id); });
    store.set('thrifthubCart', flat);
}

const totalItems = () => [...qty.values()].reduce((a, b) => a + b, 0);
const pct = p => (p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0);

/* ---------- header badges ---------- */
function updateBadges() {
    $('wishCount').textContent = wishlist.size;
    $('cartCount').textContent = totalItems();
    $('wishCount').classList.toggle('zero', wishlist.size === 0);
    $('cartCount').classList.toggle('zero', totalItems() === 0);
}

/* ---------- cart rows ---------- */
function metaOf(p) {
    const size = p.sizes && p.sizes.length ? `Size: ${p.sizes[Math.floor(p.sizes.length / 2)]}` : p.label;
    return `${p.condition} <i class="ca-dot"></i> ${size}`;
}

function rowHTML(p, n) {
    const off = pct(p);
    return `
    <article class="ca-row" data-id="${p.id}">
        <div class="ca-thumb"><img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'"></div>

        <div class="ca-info">
            <h3>${p.name}</h3>
            <p class="ca-meta">${metaOf(p)}</p>
            <div class="ca-prices">
                <span class="ca-price">${naira(p.price)}</span>
                ${off ? `<span class="ca-old">${naira(p.old)}</span><span class="ca-off">${off}% OFF</span>` : ''}
            </div>
        </div>

        <div class="ca-qty" aria-label="Quantity">
            <button type="button" data-act="dec" aria-label="Decrease quantity" ${n <= 1 ? 'disabled' : ''}><i class="fa-solid fa-minus"></i></button>
            <span>${n}</span>
            <button type="button" data-act="inc" aria-label="Increase quantity" ${n >= MAX_QTY ? 'disabled' : ''}><i class="fa-solid fa-plus"></i></button>
        </div>

        <div class="ca-line-total">${naira(p.price * n)}</div>

        <button type="button" class="ca-remove" data-act="remove" aria-label="Remove ${p.name}"><i class="fa-regular fa-trash-can"></i></button>
    </article>`;
}

/* ---------- order summary ---------- */
function renderSummary() {
    let now = 0, was = 0;
    qty.forEach((n, id) => { const p = CATALOG.get(id); now += p.price * n; was += Math.max(p.old, p.price) * n; });

    const items = totalItems();
    const ship = items === 0 || now >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;

    $('caSubLabel').textContent = `Subtotal (${items} item${items === 1 ? '' : 's'})`;
    $('caSub').textContent = naira(was);
    $('caDisc').textContent = '-' + naira(was - now);
    $('caShip').textContent = items === 0 ? '₦0' : (ship === 0 ? 'Free' : naira(ship));
    $('caTotal').textContent = naira(now + ship);

    $('caShipNote').textContent = items === 0 ? '' :
        ship === 0 ? 'You got free shipping!' :
        `Add ${naira(FREE_SHIPPING_OVER - now)} more to get free shipping.`;
}

/* ---------- recommendations: one from each category first, never something already in the cart ---------- */
function renderRecommended() {
    const pool = PRODUCTS.filter(p => !qty.has(p.id));
    const byCat = {};
    pool.forEach(p => (byCat[p.category] = byCat[p.category] || []).push(p));

    const picks = [];
    const lists = Object.values(byCat);
    for (let i = 0; picks.length < 5 && lists.some(l => l[i]); i++) {
        lists.forEach(l => { if (l[i] && picks.length < 5) picks.push(l[i]); });
    }

    $('caRec').innerHTML = picks.map(p => `
        <article class="ca-rec-card">
            <div class="ca-rec-img">
                <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">
                <button type="button" class="ca-heart ${wishlist.has(p.id) ? 'active' : ''}" data-id="${p.id}" aria-label="Add to wishlist">
                    <i class="${wishlist.has(p.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
            </div>
            <h4>${p.name}</h4>
            <span class="ca-rec-price">${naira(p.price)}</span>
            <button type="button" class="ca-rec-add" data-id="${p.id}"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
        </article>`).join('');
}

/* ---------- main render ---------- */
function render() {
    const empty = qty.size === 0;

    $('caList').innerHTML = [...qty].map(([id, n]) => rowHTML(CATALOG.get(id), n)).join('');
    $('caEmpty').hidden = !empty;
    $('caClear').hidden = empty;
    $('caCheckout').disabled = empty;
    $('caCount').textContent = `(${totalItems()})`;

    renderSummary();
    renderRecommended();
    updateBadges();
}

/* ---------- events ---------- */
$('caList').addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const id = Number(btn.closest('.ca-row').dataset.id);
    const n = qty.get(id);

    if (btn.dataset.act === 'inc' && n < MAX_QTY) qty.set(id, n + 1);
    if (btn.dataset.act === 'dec' && n > 1)       qty.set(id, n - 1);
    if (btn.dataset.act === 'remove')             qty.delete(id);

    save();
    render();
});

$('caClear').addEventListener('click', () => {
    if (!confirm('Remove everything from your cart?')) return;
    qty = new Map();
    save();
    render();
});

$('caRec').addEventListener('click', e => {
    const heart = e.target.closest('.ca-heart');
    if (heart) {
        const id = Number(heart.dataset.id);
        wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
        store.set('thrifthubWishlist', [...wishlist]);
        heart.classList.toggle('active', wishlist.has(id));
        heart.querySelector('i').className = (wishlist.has(id) ? 'fa-solid' : 'fa-regular') + ' fa-heart';
        updateBadges();
        return;
    }

    const add = e.target.closest('.ca-rec-add');
    if (add) {
        const id = Number(add.dataset.id);
        qty.set(id, Math.min(MAX_QTY, (qty.get(id) || 0) + 1));
        save();
        render();                       // the new item appears in the cart above
        toast(`${CATALOG.get(id).name} added to your cart`);
    }
});

let toastTimer;
function toast(msg) {
    const t = $('caToast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

$('caCheckout').addEventListener('click', () => {
    /* There is no checkout page yet. When you build one, send people there instead:
       window.location.href = 'thrift-checkout.html';                                    */
    toast('Checkout is coming soon!');
});

render();