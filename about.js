/* =========================================================
   THRIFTHUB ABOUT PAGE
   ========================================================= */

/* ---------- header badges (same data the shop page saves) ---------- */
function readStore(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch (e) { return fallback; }
}

function updateBadges() {
    const wish = readStore('thrifthubWishlist', []).length;
    const cart = readStore('thrifthubCart', []).length;

    const w = document.getElementById('wishCount');
    const c = document.getElementById('cartCount');
    w.textContent = wish;
    c.textContent = cart;
    w.classList.toggle('zero', wish === 0);
    c.classList.toggle('zero', cart === 0);
}
updateBadges();

/* ---------- count-up animation for the stats ---------- */
function animateCount(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const decimals = Number(el.dataset.decimals || 0);
    const duration = 1400;
    const start = performance.now();

    function frame(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);                 // ease-out
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

const counters = document.querySelectorAll('.count');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });
    counters.forEach(c => observer.observe(c));
}

/* ---------- newsletter ---------- */
document.querySelector('.about-news-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    form.querySelector('button').textContent = 'Subscribed ✓';
    form.reset();
});