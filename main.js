// ==========================================
// VELOURA — Homepage Scripts
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initMobileMenu();
    initSearch();
    initAnnouncementBar();
    initFeaturedProducts();
    initTestimonials();
    initEmailForm();
    initScrollAnimations();
});

// ---- NAV SCROLL EFFECT ----
function initNav() {
    const header = document.getElementById('header');
    if (!header) return;
    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ---- MOBILE MENU ----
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

    // Close on link click
    mobileMenu?.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// ---- SEARCH ----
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

// ---- ANNOUNCEMENT BAR ----
function initAnnouncementBar() {
    const bar = document.getElementById('announcementBar');
    const closeBtn = document.getElementById('closeAnnouncement');
    closeBtn?.addEventListener('click', () => {
        if (bar) {
            bar.style.height = bar.offsetHeight + 'px';
            bar.style.overflow = 'hidden';
            bar.style.transition = 'height 0.3s ease, opacity 0.3s ease';
            requestAnimationFrame(() => {
                bar.style.height = '0';
                bar.style.opacity = '0';
                setTimeout(() => bar.remove(), 300);
            });
        }
    });
}

// ---- FEATURED PRODUCTS ----
function initFeaturedProducts() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;

    const featured = getFeaturedProducts();
    grid.innerHTML = featured.map(p => buildProductCard(p)).join('');

    requestAnimationFrame(() => initFadeAnimations());
}

// ---- TESTIMONIALS SLIDER ----
function initTestimonials() {
    const slider = document.getElementById('testimonialsSlider');
    const dotsContainer = document.getElementById('testimonialDots');
    if (!slider || !dotsContainer) return;

    const cards = slider.querySelectorAll('.testimonial-card');
    const dots = dotsContainer.querySelectorAll('.dot');
    let current = 0;
    let interval;

    function goTo(index) {
        cards[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = index;
        cards[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function next() {
        goTo((current + 1) % cards.length);
    }

    function startAuto() {
        interval = setInterval(next, 5000);
    }
    function stopAuto() { clearInterval(interval); }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            stopAuto();
            goTo(parseInt(dot.dataset.dot));
            startAuto();
        });
    });

    startAuto();
}

// ---- EMAIL FORM ----
function initEmailForm() {
    const form = document.getElementById('emailForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('emailInput');
        const email = input?.value.trim();
        if (!email) return;

        const btn = form.querySelector('button[type="submit"]');
        if (btn) {
            btn.textContent = '✓ Subscribed!';
            btn.disabled = true;
        }
        if (input) {
            input.value = '';
            input.disabled = true;
        }
        showToast('Welcome to Veloura! 🌟');
    });
}

// ---- SCROLL ANIMATIONS ----
function initScrollAnimations() {
    // Stagger product cards
    const productCards = document.querySelectorAll('.product-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = Array.from(productCards).indexOf(entry.target) % 3 * 120;
                setTimeout(() => entry.target.classList.add('visible'), delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    productCards.forEach(card => {
        card.classList.add('fade-up');
        observer.observe(card);
    });

    // General fade-up elements
    const fadeEls = document.querySelectorAll('.usp-item, .category-card, .lookbook-item');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeEls.forEach(el => {
        el.classList.add('fade-up');
        fadeObserver.observe(el);
    });
}
