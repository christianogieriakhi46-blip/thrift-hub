/* =========================================================
   THRIFTHUB SPECIAL OFFERS PAGE
   - edit the OFFERS array to change the cards
   - price is worked out from "old" and "off" (the % discount)
   - ids match shop.js, so the cart / wishlist badges stay in sync
   ========================================================= */

const IMG = './thrifthub-images/3-products/';

const OFFERS = [
    { id: 12, name: 'Brown Knit Polo',        blurb: 'Timeless style, big savings.',   old: 12500, off: 40, img: IMG + 'tees-and-polos/polo-brown.webp' },
    { id: 2,  name: 'Varsity Jacket',         blurb: 'Classic, durable, and affordable.', old: 14000, off: 35, img: IMG + 'jackets/varsity-black-white.webp' },
    { id: 18, name: 'Charcoal Pullover Hoodie', blurb: 'Comfort meets style.',          old: 16000, off: 50, img: IMG + 'hoodies/hoodie-gray.webp' },
    { id: 11, name: 'Graphic Cap',            blurb: 'A must-have accessory.',          old: 6000,  off: 45, img: IMG + 'caps-and-hats/cap-black-graphic.webp' },
    { id: 5,  name: 'Classic White Sneakers', blurb: 'Iconic and budget-friendly.',     old: 22000, off: 30, img: IMG + 'shoes/sneakers-white.webp' },
    { id: 6,  name: 'Burgundy Zip Hoodie',    blurb: 'Stay warm, stay stylish.',        old: 15000, off: 25, img: IMG + 'hoodies/hoodie-burgundy-zip.webp' }
];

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
const priceOf = o => Math.round(o.old * (1 - o.off / 100));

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