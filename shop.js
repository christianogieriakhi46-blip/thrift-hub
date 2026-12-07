/* =========================================================
   THRIFTHUB SHOP PAGE
   - the PRODUCTS list now lives in products.js (load it BEFORE this file)
   ========================================================= */

/* products.js holds the product list. If the page forgot to load it, load it here so the shop still works. */
(function () {
    function start() {


const CATEGORIES = ["Men's Fashion", "Women's Fashion", 'Shoes', 'Bags', 'Caps & Hats', 'Others'];
const PER_PAGE = 12;

/* ---------- state ---------- */
const state = {
    cats: new Set(),
    price: 'any',
    sizes: new Set(),
    conds: new Set(),
    sort: 'popular',
    query: '',
    page: 1
};

const store = {
    get(key, fallback) {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch (e) { return fallback; }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    }
};

let wishlist = new Set(store.get('thrifthubWishlist', []));
let cart = store.get('thrifthubCart', []);   // array of product ids

/* ---------- elements ---------- */
const $ = id => document.getElementById(id);
const grid = $('productGrid');
const pagination = $('pagination');
const resultCount = $('resultCount');
const filtersPanel = $('filters');

const naira = n => '₦' + n.toLocaleString('en-NG');
const discountOf = p => Math.round((1 - p.price / p.old) * 100);

/* ---------- sidebar: categories with live counts ---------- */
function buildCategories() {
    $('categoryList').innerHTML = CATEGORIES.map(c => {
        const count = PRODUCTS.filter(p => p.category === c).length;
        return `<label class="opt ${count === 0 ? 'disabled' : ''}"><input type="checkbox" value="${c}"> ${c} <em>(${count})</em></label>`;
    }).join('');
}

/* ---------- filtering / sorting ---------- */
function matchesPrice(p) {
    if (state.price === 'any') return true;
    const [min, max] = state.price.split('-');
    const lo = Number(min);
    const hi = max === 'max' ? Infinity : Number(max);
    if (max === 'max') return p.price > lo;        // "Above ₦15,000"
    return p.price >= (lo === 0 ? 0 : lo + 0.01) && p.price <= hi;
}

/* ---------- search: matches the name, the category and common alternative words ---------- */
const CATEGORY_WORDS = {
    "Men's Fashion":   'men man male menswear',
    "Women's Fashion": 'women woman ladies female womenswear dress',
    'Shoes':           'shoe sneaker sneakers footwear boots',
    'Bags':            'bag handbag backpack purse',
    'Caps & Hats':     'cap caps hat hats',
    'Others':          'accessories other'
};

function matchesQuery(p) {
    if (state.query === '') return true;
    const words = `${p.name} ${p.category} ${CATEGORY_WORDS[p.category] || ''}`
        .toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/);
    // every typed word must be the start of a word in the product, e.g. "grey hood" finds "Grey Hoodie"
    return state.query.split(/\s+/).every(t => {
        t = t.replace(/[^a-z0-9']/g, '');
        if (!t) return true;
        const singular = t.length > 3 ? t.replace(/(es|s)$/, '') : t;     // hoodies -> hoodi, jeans -> jean
        return words.some(w => w.startsWith(t) || (singular.length > 2 && w.startsWith(singular)));
    });
}

function getFiltered() {
    let list = PRODUCTS.filter(p =>
        (state.cats.size === 0 || state.cats.has(p.category)) &&
        matchesPrice(p) &&
        (state.sizes.size === 0 || p.sizes.some(sz => state.sizes.has(sz))) &&
        (state.conds.size === 0 || state.conds.has(p.condition)) &&
        matchesQuery(p)
    );

    if (state.sort === 'low')      list.sort((a, b) => a.price - b.price);
    if (state.sort === 'high')     list.sort((a, b) => b.price - a.price);
    if (state.sort === 'discount') list.sort((a, b) => discountOf(b) - discountOf(a));
    return list;
}

/* ---------- render ---------- */
function cardHTML(p) {
    const liked = wishlist.has(p.id);
    const sizeText = p.sizes.length ? p.sizes.join('/') : p.label;
    const fit = p.fit === 'contain' ? 'contain' : 'cover';
    return `
    <article class="product-card">
        <div class="product-img" ${p.bg ? `style="background:${p.bg}"` : ''}>
            <img src="${p.img}" alt="${p.name}" loading="lazy" style="object-fit:${fit}" onerror="this.style.display='none'">
            <span class="tag">${p.condition} · ${sizeText}</span>
            <button class="wish-btn ${liked ? 'active' : ''}" data-id="${p.id}" aria-label="Add to wishlist">
                <i class="${liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
        </div>
        <div class="product-info">
            <h3>${p.name}</h3>
            <div class="price-row">
                <span class="price">${naira(p.price)}</span>
                <span class="old-price">${naira(p.old)}</span>
                <span class="discount">-${discountOf(p)}%</span>
            </div>
            <button class="add-cart" data-id="${p.id}"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
        </div>
    </article>`;
}

function render() {
    const list = getFiltered();
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / PER_PAGE));
    if (state.page > pages) state.page = pages;

    const start = (state.page - 1) * PER_PAGE;
    const slice = list.slice(start, start + PER_PAGE);

    if (total === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <i class="fa-regular fa-face-frown"></i>
                <h3>No items found</h3>
                <p>Try removing a filter or searching for something else.</p>
            </div>`;
        resultCount.textContent = state.cats.size === 1 ? `Showing 0 products in ${[...state.cats][0]}` : 'Showing 0 products';
    } else {
        grid.innerHTML = slice.map(cardHTML).join('');
        const inCat = state.cats.size === 1 ? ` in ${[...state.cats][0]}` : '';
        resultCount.textContent = `Showing ${start + 1}–${start + slice.length} of ${total} products${inCat}`;
    }

    renderPagination(pages);
}

function renderPagination(pages) {
    if (pages <= 1) { pagination.innerHTML = ''; return; }

    let html = '';
    if (state.page > 1) {
        html += `<button class="page-btn" data-page="${state.page - 1}" aria-label="Previous page"><i class="fa-solid fa-angle-left"></i></button>`;
    }
    for (let i = 1; i <= pages; i++) {
        html += `<button class="page-btn ${i === state.page ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    if (state.page < pages) {
        html += `<button class="page-btn" data-page="${state.page + 1}" aria-label="Next page"><i class="fa-solid fa-angle-right"></i></button>`;
    }
    pagination.innerHTML = html;
}

/* ---------- header badges ---------- */
function updateBadges() {
    const w = $('wishCount'), c = $('cartCount');
    w.textContent = wishlist.size;
    c.textContent = cart.length;
    w.classList.toggle('zero', wishlist.size === 0);
    c.classList.toggle('zero', cart.length === 0);
}

/* ---------- events: grid (wishlist + cart) ---------- */
grid.addEventListener('click', e => {
    const wish = e.target.closest('.wish-btn');
    if (wish) {
        const id = Number(wish.dataset.id);
        wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
        store.set('thrifthubWishlist', [...wishlist]);

        const liked = wishlist.has(id);
        wish.classList.toggle('active', liked);
        const icon = wish.querySelector('i');
        icon.classList.toggle('fa-solid', liked);
        icon.classList.toggle('fa-regular', !liked);
        updateBadges();
        return;
    }

    const add = e.target.closest('.add-cart');
    if (add) {
        cart.push(Number(add.dataset.id));
        store.set('thrifthubCart', cart);
        updateBadges();

        add.classList.add('added');
        add.innerHTML = '<i class="fa-solid fa-check"></i> Added';
        setTimeout(() => {
            add.classList.remove('added');
            add.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Add to Cart';
        }, 1200);
    }
});

/* ---------- events: pagination ---------- */
pagination.addEventListener('click', e => {
    const btn = e.target.closest('.page-btn');
    if (!btn) return;
    state.page = Number(btn.dataset.page);
    render();
    document.querySelector('.shop-layout').scrollIntoView({ behavior: 'smooth' });
});

/* ---------- events: sidebar ---------- */
document.querySelectorAll('.filter-head').forEach(head => {
    head.addEventListener('click', () => head.parentElement.classList.toggle('collapsed'));
});

$('sizeList').addEventListener('click', e => {
    const btn = e.target.closest('.size-btn');
    if (btn) btn.classList.toggle('active');
});

$('applyFilters').addEventListener('click', () => {
    state.cats = new Set([...document.querySelectorAll('#categoryList input:checked')].map(i => i.value));
    state.price = document.querySelector('input[name="price"]:checked').value;
    state.sizes = new Set([...document.querySelectorAll('.size-btn.active')].map(b => b.dataset.size));
    state.conds = new Set([...document.querySelectorAll('#conditionList input:checked')].map(i => i.value));
    state.page = 1;
    render();
    filtersPanel.classList.remove('open');
});

$('clearFilters').addEventListener('click', () => {
    document.querySelectorAll('#categoryList input, #conditionList input').forEach(i => i.checked = false);
    document.querySelector('input[name="price"][value="any"]').checked = true;
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    state.cats.clear(); state.sizes.clear(); state.conds.clear();
    state.price = 'any';
    state.query = '';
    $('searchInput').value = '';
    state.page = 1;
    render();
});

/* mobile filter panel */
$('filterToggle').addEventListener('click', () => filtersPanel.classList.add('open'));
$('filtersClose').addEventListener('click', () => filtersPanel.classList.remove('open'));

/* ---------- events: toolbar ---------- */
$('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    state.page = 1;
    render();
});

$('gridBtn').addEventListener('click', () => setView('grid'));
$('listBtn').addEventListener('click', () => setView('list'));

function setView(mode) {
    grid.classList.toggle('list', mode === 'list');
    $('gridBtn').classList.toggle('active', mode === 'grid');
    $('listBtn').classList.toggle('active', mode === 'list');
}

/* ---------- events: header search ---------- */
$('searchInput').addEventListener('input', e => {
    state.query = e.target.value.trim().toLowerCase();
    state.page = 1;
    render();
});

/* ---------- footer newsletter ---------- */
document.querySelectorAll('.news-form').forEach(form => {
    form.addEventListener('submit', e => {
        e.preventDefault();
        form.querySelector('button').textContent = 'Subscribed ✓';
        form.reset();
    });
});

/* ---------- open from a link like thrift-shop.html?category=Shoes ---------- */
function applyCategoryFromURL() {
    let wanted = null;
    try { wanted = new URLSearchParams(window.location.search).get('category'); } catch (e) { /* ignore */ }
    if (!wanted) return;

    const match = CATEGORIES.find(c => c.toLowerCase() === wanted.toLowerCase());
    if (!match) return;

    state.cats.add(match);
    document.querySelectorAll('#categoryList input').forEach(i => { i.checked = (i.value === match); });
}

/* ---------- open from a header search on another page: thrift-shop.html?q=hoodie ---------- */
function applySearchFromURL() {
    let q = '';
    try { q = (new URLSearchParams(window.location.search).get('q') || '').trim(); } catch (e) { /* ignore */ }
    if (!q) return;
    $('searchInput').value = q;
    state.query = q.toLowerCase();
}

/* pressing Enter in the shop page's own search box just jumps down to the results */
$('searchInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.querySelector('.shop-layout').scrollIntoView({ behavior: 'smooth' });
    }
});

/* ---------- init ---------- */
buildCategories();
applyCategoryFromURL();
applySearchFromURL();
updateBadges();
render();

    }

    if (typeof PRODUCTS !== 'undefined') {
        start();
    } else {
        const s = document.createElement('script');
        s.src = 'products.js';
        s.onload = start;
        s.onerror = function () {
            const grid = document.getElementById('productGrid');
            if (grid) grid.innerHTML = '<p style="padding:2rem">Could not load products.js. Put it in the same folder as thrift-shop.html.</p>';
        };
        document.head.appendChild(s);
    }
})();