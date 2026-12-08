/* =========================================================
   THRIFTHUB DEALS PAGE
   - edit DEAL_IDS to choose which products show here (prices live in products.js)
   - ids match the ids in shop.js so the cart / wishlist badges stay in sync
   ========================================================= */

/* Which products appear in Hot Deals. Names, prices and photos come from
   products.js, so a card always shows the same price the cart charges. */
const DEAL_IDS = [1, 7, 3, 4, 6];

const DEALS = DEAL_IDS
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter(Boolean)
    .map(p => ({
        id: p.id,
        name: p.name,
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

let wishlist = new Set(store.get('thrifthubWishlist', []));
let cart = store.get('thrifthubCart', []);

const naira = n => '₦' + n.toLocaleString('en-NG');
const $ = id => document.getElementById(id);

/* ---------- header badges ---------- */
function updateBadges() {
    $('wishCount').textContent = wishlist.size;
    $('cartCount').textContent = cart.length;
    $('wishCount').classList.toggle('zero', wishlist.size === 0);
    $('cartCount').classList.toggle('zero', cart.length === 0);
}

/* ---------- hot deals ---------- */
function cardHTML(d) {
    const liked = wishlist.has(d.id);
    return `
    <article class="deal-card">
        <div class="deal-img">
            <img src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.style.display='none'">
            <span class="deal-off">-${d.off}%</span>
            <button class="deal-wish ${liked ? 'active' : ''}" data-id="${d.id}" aria-label="Add to wishlist">
                <i class="${liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
        </div>
        <div class="deal-info">
            <h3>${d.name}</h3>
            <div class="deal-price"><b>${naira(d.price)}</b><s>${naira(d.old)}</s></div>
            <button class="deal-add" data-id="${d.id}"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
        </div>
    </article>`;
}

$('hotGrid').innerHTML = DEALS.map(cardHTML).join('');

$('hotGrid').addEventListener('click', e => {
    const wish = e.target.closest('.deal-wish');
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

    const add = e.target.closest('.deal-add');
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

/* ---------- flash deal countdown ----------
   The end time is saved in the browser so the clock keeps running when you refresh.
   When it reaches zero it restarts, so the page never shows an expired timer.        */
const FLASH_LENGTH = ((12 * 60 + 45) * 60 + 30) * 1000;      // 12h 45m 30s, like the design
const RESTART_AFTER = 3 * 24 * 60 * 60 * 1000;               // new 3-day sale after it ends

function getEnd() {
    let end = Number(store.get('thrifthubFlashEnd', 0));
    if (!end || end < Date.now()) {
        end = Date.now() + FLASH_LENGTH;
        store.set('thrifthubFlashEnd', end);
    }
    return end;
}

let flashEnd = getEnd();
const pad = n => String(n).padStart(2, '0');

function tick() {
    let left = flashEnd - Date.now();
    if (left <= 0) {
        flashEnd = Date.now() + RESTART_AFTER;
        store.set('thrifthubFlashEnd', flashEnd);
        left = RESTART_AFTER;
    }
    const s = Math.floor(left / 1000);
    $('cdDays').textContent  = pad(Math.floor(s / 86400));
    $('cdHours').textContent = pad(Math.floor((s % 86400) / 3600));
    $('cdMins').textContent  = pad(Math.floor((s % 3600) / 60));
    $('cdSecs').textContent  = pad(s % 60);
}

tick();
setInterval(tick, 1000);

/* ---------- newsletter ---------- */
document.querySelector('.deals-news-form').addEventListener('submit', e => {
    e.preventDefault();
    e.target.querySelector('button').textContent = 'Subscribed ✓';
    e.target.reset();
});

/* ---------- init ---------- */
updateBadges();