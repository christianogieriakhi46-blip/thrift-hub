/* =========================================================
   THRIFTHUB SPECIAL OFFERS PAGE
   - edit OFFER_BLURBS to choose which products show here (prices live in products.js)
   - the % off is worked out from the product's price and old price
   - ids match shop.js, so the cart / wishlist badges stay in sync
   ========================================================= */

/* Which products appear here, plus the short line under each name.
   Names, prices and photos come from products.js, so a card always shows
   the same price the cart charges. */
const OFFER_BLURBS = [
    { id: 12, blurb: 'Timeless style, big savings.' },
    { id: 2,  blurb: 'Classic, durable, and affordable.' },
    { id: 18, blurb: 'Comfort meets style.' },
    { id: 11, blurb: 'A must-have accessory.' },
    { id: 5,  blurb: 'Iconic and budget-friendly.' },
    { id: 6,  blurb: 'Stay warm, stay stylish.' }
];

const OFFERS = OFFER_BLURBS
    .map(o => ({ o, p: PRODUCTS.find(p => p.id === o.id) }))
    .filter(x => x.p)
    .map(({ o, p }) => ({
        id: p.id,
        name: p.name,
        blurb: o.blurb,
        price: p.price,
        old: p.old,
        off: Math.round((1 - p.price / p.old) * 100),   // % off, worked out from the two prices
        img: p.img
    }));

/* ---------- safe storage (same keys the Shop page uses) ---------- */
const store = {
    get(key, fallback) {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch (e) { return fallback; }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    }
};

const wishlist = new Set(store.get('thrifthubWishlist', []));
const cart = store.get('thrifthubCart', []);

const naira = n => '₦' + n.toLocaleString('en-NG');
const $ = id => document.getElementById(id);
const priceOf = o => o.price;

/* ---------- header badges ---------- */
function updateBadges() {
    $('wishCount').textContent = wishlist.size;
    $('cartCount').textContent = cart.length;
    $('wishCount').classList.toggle('zero', wishlist.size === 0);
    $('cartCount').classList.toggle('zero', cart.length === 0);
}

/* ---------- cards ---------- */
function cardHTML(o) {
    return `
    <article class="so-card">
        <div class="so-img">
            <img src="${o.img}" alt="${o.name}" loading="lazy" onerror="this.style.display='none'">
            <span class="so-off">${o.off}% OFF</span>
        </div>
        <div class="so-info">
            <h3>${o.name}</h3>
            <p>${o.blurb}</p>
            <span class="so-price">${naira(priceOf(o))}</span>
            <span class="so-old">${naira(o.old)}</span>
            <button class="so-add" data-id="${o.id}"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
        </div>
    </article>`;
}

$('soGrid').innerHTML = OFFERS.map(cardHTML).join('');

$('soGrid').addEventListener('click', e => {
    const add = e.target.closest('.so-add');
    if (!add) return;

    cart.push(Number(add.dataset.id));
    store.set('thrifthubCart', cart);
    updateBadges();

    add.classList.add('added');
    add.innerHTML = '<i class="fa-solid fa-check"></i> Added';
    setTimeout(() => {
        add.classList.remove('added');
        add.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Add to Cart';
    }, 1200);
});

/* ---------- newsletter ---------- */
document.querySelector('.so-news-form').addEventListener('submit', e => {
    e.preventDefault();
    e.target.querySelector('button').textContent = 'Subscribed ✓';
    e.target.reset();
});

updateBadges();