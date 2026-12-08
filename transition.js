/* =========================================================
   THRIFTHUB SITE EXTRAS (loaded in the <head> of every page)
     1) page slide transitions   (below)
     2) mobile menu              (at the bottom of this file)

   PAGE TRANSITIONS
   Going to a page that is further along the menu (Home -> Shop -> About
   -> Deals -> Contact -> Cart) slides the new page in from the RIGHT.
   Going back to an earlier page slides it in from the LEFT.
   The browser Back / Forward buttons work the same way.

   Put this in the <head> of every page (so there is no flash):
       <script src="transition.js"></script>
   ========================================================= */
(function () {
    /* the order of the pages: bigger number = further to the right */
    const ORDER = {
        'index.html':          0,
        'thrift-shop.html':    1,
        'thrift-about.html':   2,
        'thrift-deals.html':   3,
        'thrift-special-deals.html': 3.1,
        'thrift-bundle-deals.html':  3.2,
        'thrift-contact.html': 4,
        'thrift-cart.html':    5
    };

    const ENTER_MS = 450;
    const EXIT_MS = 260;

    function indexOf(pathname) {
        const file = decodeURIComponent((pathname || '').split('/').pop() || '');
        if (file in ORDER) return ORDER[file];
        return file === '' || file === 'index.html' ? 0 : null;   // "/" counts as Home
    }

    const html = document.documentElement;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- the animations (injected, so there is no extra css file) ---- */
    const css = document.createElement('style');
    css.textContent = `
        html.pt-in-right, html.pt-in-left, html.pt-out-left, html.pt-out-right { overflow-x: hidden; }
        html.pt-in-right body { animation: ptInRight ${ENTER_MS}ms cubic-bezier(.22,.8,.3,1) backwards; }
        html.pt-in-left  body { animation: ptInLeft  ${ENTER_MS}ms cubic-bezier(.22,.8,.3,1) backwards; }
        html.pt-out-left  body { animation: ptOutLeft  ${EXIT_MS}ms ease-in forwards; }
        html.pt-out-right body { animation: ptOutRight ${EXIT_MS}ms ease-in forwards; }
        @keyframes ptInRight  { from { transform: translateX(100%);  opacity: .4; } to { transform: none; opacity: 1; } }
        @keyframes ptInLeft   { from { transform: translateX(-100%); opacity: .4; } to { transform: none; opacity: 1; } }
        @keyframes ptOutLeft  { to { transform: translateX(-18%); opacity: 0; } }
        @keyframes ptOutRight { to { transform: translateX(18%);  opacity: 0; } }
    `;
    document.head.appendChild(css);

    /* ---- slide IN: compare this page with the one we came from ---- */
    const here = indexOf(location.pathname);
    let before = null;
    try {
        const saved = sessionStorage.getItem('thrifthubLastPage');
        before = saved === null ? null : Number(saved);
        if (here !== null) sessionStorage.setItem('thrifthubLastPage', String(here));
    } catch (e) { /* storage blocked */ }

    if (!reduce && here !== null && before !== null && before !== here) {
        const cls = here > before ? 'pt-in-right' : 'pt-in-left';
        html.classList.add(cls);
        setTimeout(() => html.classList.remove(cls), ENTER_MS + 80);
    }

    /* coming back from the browser's cache: make sure we are not left half slid out */
    window.addEventListener('pageshow', e => {
        if (e.persisted) html.classList.remove('pt-out-left', 'pt-out-right');
    });

    /* ---- slide OUT, then go ---- */
    function go(url) {
        let target;
        try { target = new URL(url, location.href); } catch (e) { location.href = url; return; }

        const there = indexOf(target.pathname);
        if (reduce || here === null || there === null || target.origin !== location.origin || there === here) {
            location.href = target.href;
            return;
        }
        html.classList.add(there > here ? 'pt-out-left' : 'pt-out-right');
        setTimeout(() => { location.href = target.href; }, EXIT_MS);
    }
    window.thriftGo = go;

    document.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.button !== 0) return;
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        if (a.target && a.target !== '_self') return;
        if (a.hasAttribute('download')) return;

        const href = a.getAttribute('href');
        if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) return;

        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || indexOf(url.pathname) === null) return;
        if (url.pathname === location.pathname && url.search === location.search) return;   // same page

        e.preventDefault();
        go(url.href);
    });
})();


/* =========================================================
   MOBILE MENU
   On screens narrower than 1100px the header turns into:
       logo  ........  user / heart / cart  [hamburger]
   and the page links + search box open in a panel under the header.
   On bigger screens nothing changes. No html edits are needed:
   the button and panel are built here.
   ========================================================= */
(function () {
    const BREAK = 1100;                       // px: same width where the pages stop being zoomed

    const css = document.createElement('style');
    css.textContent = `
        .tm-burger { display: none; }
        .tm-panel  { display: contents; }

        @media (max-width: ${BREAK}px) {
            :root { --top-height: 118px; }

            html .info { padding: 0.45em 1em; font-size: 0.8rem; }

            html header {
                position: relative;
                z-index: 60;
                align-items: center;
                justify-content: space-between;
                gap: 0.8rem;
                padding: 0.5rem 1rem;
                background: #fff;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
            }

            html header > img {
                height: 3.4rem;
                margin: 0;
                z-index: auto;
            }

            /* the hero banners were pulled up under the tall desktop header: undo that */
            .thrift-hero, .shop-banner, .about-hero { margin-top: 0 !important; }

            /* icons + hamburger sit together on the right */
            html .thrift-icon {
                margin: 0 0 0 auto;
                gap: 1.1rem;
                align-items: center;
            }
            html .thrift-icon i { font-size: 1.35rem; }

            .tm-burger {
                display: grid;
                place-content: center;
                gap: 5px;
                width: 2.6rem;
                height: 2.6rem;
                padding: 0;
                background: #f3effd;
                border: none;
                border-radius: 10px;
                cursor: pointer;
            }
            .tm-burger span {
                display: block;
                width: 1.3rem;
                height: 3px;
                border-radius: 3px;
                background: var(--purple, #7c3aed);
                transition: transform 0.3s, opacity 0.3s;
            }
            header.tm-open .tm-burger span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
            header.tm-open .tm-burger span:nth-child(2) { opacity: 0; }
            header.tm-open .tm-burger span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

            /* the dropdown panel */
            .tm-panel {
                display: flex;
                flex-direction: column;
                gap: 1rem;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                padding: 1rem 1rem 1.3rem;
                background: #fff;
                box-shadow: 0 18px 30px rgba(0, 0, 0, 0.18);
                border-radius: 0 0 18px 18px;
                visibility: hidden;
                opacity: 0;
                transform: translateY(-12px);
                transition: opacity 0.25s, transform 0.25s, visibility 0s linear 0.25s;
            }
            header.tm-open .tm-panel {
                visibility: visible;
                opacity: 1;
                transform: none;
                transition: opacity 0.25s, transform 0.25s;
            }

            .tm-panel .thrift-links {
                flex-direction: column;
                gap: 0.2rem;
                margin: 0;
            }
            .tm-panel .thrift-links a {
                display: block;
                padding: 0.85rem 1rem;
                border-radius: 10px;
                border-bottom: none;
                font-size: 1.1rem;
                text-decoration: none !important;
            }
            .tm-panel .thrift-links a:hover { background: #f3effd; color: var(--purple, #7c3aed); }
            .tm-panel .thrift-links a.active {
                background: #f3effd;
                color: var(--purple, #7c3aed);
                border-bottom: none;
                padding-bottom: 0.85rem;
                box-shadow: inset 4px 0 0 var(--purple, #7c3aed);
            }

            .tm-panel .thrift-search {
                width: 100%;
                margin: 0;
            }
            .tm-panel .thrift-search input {
                padding: 0.9rem 1rem 0.9rem 2.8rem;
                font-size: 1rem;
                border-radius: 12px;
            }
            .tm-panel .thrift-search i {
                top: 50%;
                left: 1rem;
                font-size: 1rem;
            }
        }

        @media (max-width: 600px) {
            html .info-2 { display: none; }
            html .info { justify-content: center; }
            html .thrift-icon { gap: 0.9rem; }
        }
    `;
    document.head.appendChild(css);

    function build() {
        const header = document.querySelector('header');
        if (!header || header.querySelector('.tm-burger')) return;

        const links = header.querySelector('.thrift-links');
        const search = header.querySelector('.thrift-search');
        const icons = header.querySelector('.thrift-icon');
        if (!links) return;

        /* panel = links + search (on big screens it is invisible: display: contents) */
        const panel = document.createElement('div');
        panel.className = 'tm-panel';
        panel.id = 'tmPanel';
        links.parentNode.insertBefore(panel, links);
        panel.appendChild(links);
        if (search) panel.appendChild(search);

        const burger = document.createElement('button');
        burger.type = 'button';
        burger.className = 'tm-burger';
        burger.setAttribute('aria-label', 'Open menu');
        burger.setAttribute('aria-controls', 'tmPanel');
        burger.setAttribute('aria-expanded', 'false');
        burger.innerHTML = '<span></span><span></span><span></span>';
        header.appendChild(burger);

        /* icons should come before the hamburger */
        if (icons) header.insertBefore(icons, burger);

        function set(open) {
            header.classList.toggle('tm-open', open);
            burger.setAttribute('aria-expanded', String(open));
            burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        }

        burger.addEventListener('click', e => { e.stopPropagation(); set(!header.classList.contains('tm-open')); });
        document.addEventListener('click', e => { if (!header.contains(e.target)) set(false); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
        window.addEventListener('resize', () => { if (window.innerWidth > BREAK) set(false); });
        window.addEventListener('pageshow', () => set(false));
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
})();