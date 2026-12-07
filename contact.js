/* =========================================================
   THRIFTHUB CONTACT PAGE
   - header badges (same localStorage keys as the Shop page)
   - message form with simple validation
   - FAQ accordion
   - newsletter
   ========================================================= */

const $ = id => document.getElementById(id);

/* ---------- header badges ---------- */
function readList(key) {
    try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
}

function updateBadges() {
    const wish = readList('thrifthubWishlist').length;
    const cart = readList('thrifthubCart').length;
    $('wishCount').textContent = wish;
    $('cartCount').textContent = cart;
    $('wishCount').classList.toggle('zero', wish === 0);
    $('cartCount').classList.toggle('zero', cart === 0);
}

/* ---------- message form ---------- */
const form = $('message');
const thanks = $('ctThanks');
const emailOK = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function check(input, ok) {
    input.closest('.ct-field').classList.toggle('invalid', !ok);
    return ok;
}

form.addEventListener('submit', e => {
    e.preventDefault();

    const name = $('ctName'), email = $('ctEmail'), text = $('ctText');
    const results = [
        check(name,  name.value.trim().length > 1),
        check(email, emailOK(email.value.trim())),
        check(text,  text.value.trim().length > 4)
    ];
    if (results.includes(false)) {
        thanks.textContent = '';
        form.querySelector('.invalid input, .invalid textarea').focus();
        return;
    }

    /* This is where the message would be sent to a server / email service. */
    thanks.textContent = `Thanks ${name.value.trim().split(' ')[0]}! Your message is on its way. We'll reply within 24 hours.`;
    thanks.classList.add('show');
    form.reset();
});

/* clear the red error as soon as the person starts fixing it */
form.addEventListener('input', e => {
    const field = e.target.closest('.ct-field');
    if (field) field.classList.remove('invalid');
});

/* ---------- FAQ accordion (one open at a time) ---------- */
$('ctFaq').addEventListener('click', e => {
    const btn = e.target.closest('.ct-qbtn');
    if (!btn) return;

    const item = btn.parentElement;
    const willOpen = !item.classList.contains('open');

    document.querySelectorAll('#ctFaq .ct-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.ct-qbtn').setAttribute('aria-expanded', 'false');
    });

    if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
    }
});

/* ---------- newsletter ---------- */
document.querySelector('.ct-news-form').addEventListener('submit', e => {
    e.preventDefault();
    e.target.querySelector('button').textContent = 'Subscribed ✓';
    e.target.reset();
});

updateBadges();