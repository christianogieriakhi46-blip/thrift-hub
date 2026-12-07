/* =========================================================
   THRIFTHUB HOME PAGE: makes the "Featured Finds" cards work
   - "Add to Cart" puts the item in the same cart the other pages use
   - the heart adds / removes it from the wishlist
   - cards are matched to products.js by their name, so no extra
     markup is needed in the html
   Load order at the bottom of thrift-home.html:
       products.js, search.js, home.js
   ========================================================= */
(function () {
    if (typeof PRODUCTS === 'undefined') return;        // products.js missing

    const byName = new Map(PRODUCTS.map(p => [p.name.trim().toLowerCase(), p]));

    function read(key) {
        try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; }
        catch (e) { return []; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    }
    function refresh() {
        if (window.refreshHeaderBadges) window.refreshHeaderBadges();
    }

    document.querySelectorAll('.thrift-featured .product-card').forEach(card => {
        const title = card.querySelector('h3');
        const product = title && byName.get(title.textContent.trim().toLowerCase());
        if (!product) return;

        const heart = card.querySelector('.wish-btn');
        const add = card.querySelector('.add-cart');

        /* heart: show the saved state, then toggle on click */
        if (heart) {
            const paint = on => {
                heart.classList.toggle('active', on);
                const i = heart.querySelector('i');
                if (i) i.className = (on ? 'fa-solid' : 'fa-regular') + ' fa-heart';
            };
            paint(read('thrifthubWishlist').includes(product.id));

            heart.addEventListener('click', () => {
                let list = read('thrifthubWishlist');
                const on = !list.includes(product.id);
                list = on ? [...list, product.id] : list.filter(id => id !== product.id);
                write('thrifthubWishlist', list);
                paint(on);
                refresh();
            });
        }

        /* add to cart */
        if (add) {
            const original = add.innerHTML;
            add.addEventListener('click', () => {
                write('thrifthubCart', [...read('thrifthubCart'), product.id]);
                refresh();

                add.innerHTML = '<i class="fa-solid fa-check"></i> Added';
                add.style.background = 'var(--purple)';
                setTimeout(() => { add.innerHTML = original; add.style.background = ''; }, 1200);
            });
        }
    });
})();