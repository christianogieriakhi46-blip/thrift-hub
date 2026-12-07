/* =========================================================
   THRIFTHUB BUNDLE DEALS PAGE
   - edit the BUNDLES array to change the cards
   - "original" is the full price, "off" is the % discount.
     The bundle price and the "Save" amount are worked out for you.
   ========================================================= */

const IMG = './thrifthub-images/3-products/';

const BUNDLES = [
    {
        id: 1001, ribbon: 'Buy 2 Get 10% Off', name: 'T-Shirt Bundle', any: 'Any 2 T-Shirts',
        original: 14000, off: 10,
        imgs: [IMG + 'tees-and-polos/tee-brown.webp', IMG + 'tees-and-polos/tee-mint.webp']
    },
    {
        id: 1002, ribbon: 'Buy 3 Get 15% Off', name: 'Hoodie Bundle', any: 'Any 3 Hoodies',
        original: 45000, off: 15,
        imgs: [IMG + 'hoodies/hoodie-cream.webp', IMG + 'hoodies/hoodie-gray.webp', IMG + 'hoodies/hoodie-burgundy-zip.webp']
    },
    {
        id: 1003, ribbon: 'Buy 2 Get 20% Off', name: 'Denim Bundle', any: 'Any 2 Jeans',
        original: 32000, off: 20,
        imgs: [IMG + 'jeans/jeans-cargo-blue.webp', IMG + 'jeans/jeans-blue-dark.webp']
    },
    {
        id: 1004, ribbon: 'Buy 4 Get 25% Off', name: 'Mixed Style Bundle', any: 'Any 4 Items',
        original: 60000, off: 25,
        imgs: [IMG + 'shirts-and-tops/shirt-white-utility.webp', IMG + 'hoodies/hoodie-cream.webp', IMG + 'jackets/jacket-leather-bomber.webp', IMG + 'jackets/varsity-black-white.webp']
    }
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
const nowPrice = b => Math.round(b.original * (1 - b.off / 100));

/* ---------- header badges ---------- */
function updateBadges() {
    $('wishCount').textContent = wishlist.size;
    $('cartCount').textContent = cart.length;
    $('wishCount').classList.toggle('zero', wishlist.size === 0);
    $('cartCount').classList.toggle('zero', cart.length === 0);
}

/* ---------- cards ---------- */
function cardHTML(b) {
    const price = nowPrice(b);
    const photos = b.imgs.map(src =>
        `<div class="bd-item"><img src="${src}" alt="" loading="lazy" onerror="this.style.display='none'"></div>`
    ).join('');

    return `
    <article class="bd-card ${b.imgs.length >= 3 ? 'bd-many' : ''}">
        <span class="bd-ribbon">${b.ribbon}</span>
        <div class="bd-items">${photos}</div>
        <div class="bd-info">
            <h3>${b.name}</h3>
            <p class="bd-any">${b.any}</p>
            <span class="bd-was">${naira(b.original)}</span>
            <span class="bd-now">${naira(price)}</span>
            <span class="bd-save">Save ${naira(b.original - price)}</span>
            <button class="bd-add" data-id="${b.id}"><i class="fa-solid fa-cart-shopping"></i> Add Bundle</button>
        </div>
    </article>`;
}

$('bdGrid').innerHTML = BUNDLES.map(cardHTML).join('');

$('bdGrid').addEventListener('click', e => {
    const add = e.target.closest('.bd-add');
    if (!add) return;

    cart.push(Number(add.dataset.id));
    store.set('thrifthubCart', cart);
    updateBadges();

    add.classList.add('added');
    add.innerHTML = '<i class="fa-solid fa-check"></i> Added';
    setTimeout(() => {
        add.classList.remove('added');
        add.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Add Bundle';
    }, 1200);
});

/* ---------- newsletter ---------- */
document.querySelector('.bd-news-form').addEventListener('submit', e => {
    e.preventDefault();
    e.target.querySelector('button').textContent = 'Subscribed ✓';
    e.target.reset();
});

updateBadges();