/* =========================================================
   THRIFTHUB HEADER (for every page except the Shop page)
   1) shows the real wishlist / cart numbers on the header icons
   2) header search: type something, press Enter (or click the magnifier)
      and you land on the Shop page showing the matching products.
   The Shop page handles its own search box, so it doesn't need this file.
   ========================================================= */
(function () {
    function count(key) {
        try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v.length : 0; }
        catch (e) { return 0; }
    }

    /* finds (or builds) the little number bubble next to a header icon,
       so it works even if the page's header has fixed/hand-written numbers */
    function setBadge(iconSelector, n, href) {
        const icon = document.querySelector('.thrift-icon ' + iconSelector);
        if (!icon) return;

        let holder = icon.closest('a');
        if (!holder) {                                   // bare icon: wrap it in a link
            holder = document.createElement('a');
            holder.href = href || '#';
            const stray = icon.nextElementSibling;       // a hand-written number sitting next to the icon
            icon.parentNode.insertBefore(holder, icon);
            holder.appendChild(icon);
            if (stray && stray.classList.contains('badge')) holder.appendChild(stray);
        }
        if (href && (!holder.getAttribute('href') || holder.getAttribute('href') === '#')) holder.href = href;
        holder.classList.add('icon-wrap');

        let badge = holder.querySelector('.badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'badge';
            holder.appendChild(badge);
        }
        badge.textContent = n;
        badge.classList.toggle('zero', n === 0);
        badge.style.display = n === 0 ? 'none' : '';     // hides it even if the page's CSS has no ".zero" rule
    }

    function refresh() {
        setBadge('.fa-heart', count('thrifthubWishlist'));
        setBadge('.fa-cart-shopping', count('thrifthubCart'), 'thrift-cart.html');
    }
    window.refreshHeaderBadges = refresh;      // other scripts (home.js) call this after adding something
    refresh();

    /* ---- header search ---- */
    const box = document.querySelector('.thrift-search');
    if (!box || document.getElementById('searchInput')) return;   // shop page: nothing to do

    const input = box.querySelector('input');

    function go() {
        const q = input.value.trim();
        const url = q ? 'thrift-shop.html?q=' + encodeURIComponent(q) : 'thrift-shop.html';
        if (window.thriftGo) window.thriftGo(url); else window.location.href = url;
    }

    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); go(); }
    });

    const icon = box.querySelector('i');
    if (icon) {
        icon.style.cursor = 'pointer';
        icon.addEventListener('click', go);
    }
})();