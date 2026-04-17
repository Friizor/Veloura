// ==========================================
// VELOURA — Product Detail Page Scripts
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initMobileMenu();
    initSearch();
    initProductPage();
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
            window.location.href = `shop.html?q=${encodeURIComponent(searchInput.value.trim())}`;
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchModal?.classList.contains('open')) closeSearch();
    });
}

// ---- PRODUCT DETAIL ----
let selectedSize = null;
let qty = 1;
let currentProduct = null;
let activeImageIndex = 0;

function initProductPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        window.location.href = 'shop.html';
        return;
    }

    const product = getProductById(id);
    if (!product) {
        window.location.href = 'shop.html';
        return;
    }

    currentProduct = product;

    // Update page meta
    document.getElementById('productPageTitle').textContent = `${product.name} — VELOURA`;
    document.getElementById('productPageDesc').content = product.description;
    document.getElementById('breadcrumbProduct').textContent = product.name;

    renderProductDetail(product);
    renderRelated(product);
    initProductTabs(product);
}

function renderProductDetail(product) {
    const grid = document.getElementById('productDetailGrid');
    if (!grid) return;

    const hasDiscount = product.salePrice !== null;
    const price = hasDiscount ? product.salePrice : product.price;
    const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '★' : '');

    grid.innerHTML = `
    <!-- IMAGES -->
    <div class="product-images">
      <div class="product-main-img" id="mainImgWrap">
        <img src="${product.images[0]}" alt="${product.name}" id="mainImg" loading="eager"/>
      </div>
      ${product.images.length > 1 ? `
        <div class="product-thumbs" id="productThumbs">
          ${product.images.map((img, i) => `
            <div class="product-thumb ${i === 0 ? 'active' : ''}" data-index="${i}" onclick="switchImage(${i})">
              <img src="${img}" alt="${product.name} view ${i + 1}" loading="lazy"/>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>

    <!-- INFO -->
    <div class="product-info">
      <p class="product-info-eyebrow">${product.category}</p>
      <h1 class="product-info-name">${product.name}</h1>
      <div class="product-info-rating">
        <span class="product-rating-stars">${'★'.repeat(5)}</span>
        <span class="product-rating-count">${product.rating} (${product.reviews} reviews)</span>
      </div>
      <div class="product-info-price">
        ${hasDiscount ? `
          <span class="product-price-was">${formatPrice(product.price)}</span>
          <span class="product-price-now sale">${formatPrice(product.salePrice)}</span>
        ` : `
          <span class="product-price-now">${formatPrice(product.price)}</span>
        `}
      </div>

      <hr class="product-info-divider"/>

      <p class="product-info-desc">${product.description}</p>

      ${product.sizes ? `
        <div class="product-option-label">Select Size</div>
        <div class="size-options" id="sizeOptions">
          ${product.sizes.map(s => `
            <button class="size-btn" data-size="${s}" onclick="selectSize('${s}')">${s}</button>
          `).join('')}
        </div>
      ` : ''}

      <div class="product-add-row">
        <div class="product-qty">
          <button class="qty-btn" onclick="changeQty(-1)" aria-label="Decrease quantity">−</button>
          <input class="qty-num" type="number" id="qtyInput" value="1" min="1" max="10" readonly/>
          <button class="qty-btn" onclick="changeQty(1)" aria-label="Increase quantity">+</button>
        </div>
        <button class="btn btn-primary product-add-btn" id="addToCartBtn" onclick="handleAddToCart()">
          Add to Bag
        </button>
        <button class="product-wishlist-btn" id="wishlistBtn" onclick="toggleProductWishlist()" aria-label="Add to Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>

      <div class="product-trust-badges">
        <div class="trust-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A227" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>18k Gold Vermeil — tarnish-resistant</span>
        </div>
        <div class="trust-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A227" stroke-width="1.5"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
          <span>Free shipping on orders over $75</span>
        </div>
        <div class="trust-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A227" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span>Free returns within 30 days</span>
        </div>
      </div>
    </div>
  `;

    // Reveal tabs
    const tabsSection = document.getElementById('productTabsSection');
    const details = document.getElementById('tabDetailsContent');
    if (tabsSection) tabsSection.style.display = 'block';
    if (details) details.textContent = product.details;
}

function switchImage(index) {
    activeImageIndex = index;
    const mainImg = document.getElementById('mainImg');
    if (mainImg) {
        mainImg.style.opacity = '0';
        mainImg.style.transition = 'opacity 0.25s ease';
        setTimeout(() => {
            mainImg.src = currentProduct.images[index];
            mainImg.style.opacity = '1';
        }, 200);
    }
    document.querySelectorAll('.product-thumb').forEach(t => {
        t.classList.toggle('active', parseInt(t.dataset.index) === index);
    });
}

function selectSize(size) {
    selectedSize = size;
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.size === size);
    });
}

function changeQty(delta) {
    qty = Math.max(1, Math.min(10, qty + delta));
    const input = document.getElementById('qtyInput');
    if (input) input.value = qty;
}

function handleAddToCart() {
    if (!currentProduct) return;

    if (currentProduct.sizes && !selectedSize) {
        showToast('Please select a size');
        // Highlight size options
        const sizeOptions = document.getElementById('sizeOptions');
        if (sizeOptions) {
            sizeOptions.style.outline = '2px solid var(--gold)';
            sizeOptions.style.borderRadius = '4px';
            setTimeout(() => sizeOptions.style.outline = '', 2000);
        }
        return;
    }

    addToCart(currentProduct, qty, selectedSize);
}

function toggleProductWishlist() {
    const btn = document.getElementById('wishlistBtn');
    if (!btn) return;
    const isWished = btn.classList.toggle('wished');
    if (isWished) {
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="#e74c3c" stroke="#e74c3c" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
        btn.style.borderColor = '#e74c3c';
        showToast('Added to wishlist ♡');
    } else {
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
        btn.style.borderColor = '';
    }
}

function initProductTabs(product) {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${target}`)?.classList.add('active');
        });
    });
}

function renderRelated(product) {
    const section = document.getElementById('relatedSection');
    const grid = document.getElementById('relatedGrid');
    if (!section || !grid) return;

    // Get products from same category, excluding current
    let related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
    if (related.length < 3) {
        const others = PRODUCTS.filter(p => p.id !== product.id && !related.includes(p));
        related = [...related, ...others].slice(0, 4);
    } else {
        related = related.slice(0, 4);
    }

    if (related.length === 0) return;

    section.style.display = 'block';
    grid.innerHTML = related.map(p => buildProductCard(p)).join('');

    requestAnimationFrame(() => {
        const cards = grid.querySelectorAll('.product-card');
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 100);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        cards.forEach(c => obs.observe(c));
    });
}
