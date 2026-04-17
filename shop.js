// ==========================================
// VELOURA — Shop Page Scripts
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initMobileMenu();
    initSearch();
    initShopPage();
});

function initNav() {
    const header = document.getElementById('header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    function openMenu() {
        mobileMenu?.classList.add('open');
        mobileOverlay?.classList.add('open');
        document.body.classList.add('no-scroll');
    }
    function closeMenu() {
        mobileMenu?.classList.remove('open');
        mobileOverlay?.classList.remove('open');
        document.body.classList.remove('no-scroll');
    }
    hamburger?.addEventListener('click', openMenu);
    mobileMenuClose?.addEventListener('click', closeMenu);
    mobileOverlay?.addEventListener('click', closeMenu);
    mobileMenu?.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeMenu));
}

function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');

    searchBtn?.addEventListener('click', () => {
        searchModal?.classList.add('open');
        setTimeout(() => searchInput?.focus(), 300);
        document.body.classList.add('no-scroll');
    });

    function closeSearch() {
        searchModal?.classList.remove('open');
        document.body.classList.remove('no-scroll');
    }
    searchClose?.addEventListener('click', closeSearch);
    searchInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSearch();
        if (e.key === 'Enter' && searchInput.value.trim()) {
            filterProducts(null, null, searchInput.value.trim());
            closeSearch();
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchModal?.classList.contains('open')) closeSearch();
    });
}

// ---- SHOP PAGE ----
let currentFilter = 'all';
let currentSort = 'featured';
let currentSearch = '';

function initShopPage() {
    const grid = document.getElementById('shopGrid');
    if (!grid) return;

    // Read URL params
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    const qParam = params.get('q');

    if (catParam) currentFilter = catParam;
    if (qParam) currentSearch = qParam;

    // Set active filter tab
    if (catParam) {
        document.querySelectorAll('.filter-tab').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === catParam);
        });
    }

    // Filter tabs
    document.getElementById('filterTabs')?.addEventListener('click', (e) => {
        if (!e.target.classList.contains('filter-tab')) return;
        currentFilter = e.target.dataset.filter;
        currentSearch = '';
        document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderShopGrid();
    });

    // Sort
    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderShopGrid();
    });

    renderShopGrid();
}

function filterProducts(filter, sort, search) {
    if (filter !== null) currentFilter = filter;
    if (sort !== null) currentSort = sort;
    if (search !== undefined) currentSearch = search;
    renderShopGrid();
}

function renderShopGrid() {
    const grid = document.getElementById('shopGrid');
    const countEl = document.getElementById('resultsCount');
    if (!grid) return;

    let products = getProductsByCategory(currentFilter);

    // Search filter
    if (currentSearch) {
        const q = currentSearch.toLowerCase();
        products = products.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
    }

    // Sort
    const sorted = [...products];
    switch (currentSort) {
        case 'price-low':
            sorted.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
            break;
        case 'price-high':
            sorted.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
            break;
        case 'newest':
            sorted.sort((a, b) => b.new - a.new);
            break;
        default:
            // featured: keep order
            break;
    }

    if (countEl) {
        countEl.textContent = `${sorted.length} ${sorted.length === 1 ? 'piece' : 'pieces'}`;
    }

    if (sorted.length === 0) {
        grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:80px 0; color:var(--gray);">
        <p style="font-family:var(--font-serif); font-size:1.5rem; margin-bottom:12px;">No pieces found</p>
        <p style="font-size:13px;">Try a different search or category</p>
      </div>
    `;
        return;
    }

    grid.innerHTML = sorted.map(p => buildProductCard(p)).join('');

    // Animate
    requestAnimationFrame(() => {
        const cards = grid.querySelectorAll('.product-card');
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 80);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });
        cards.forEach(c => obs.observe(c));
    });
}
