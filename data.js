// ==========================================
// VELOURA — Product Data
// ==========================================

const PRODUCTS = [
    {
        id: 1,
        name: "Luna Pendant Necklace",
        category: "necklaces",
        price: 89,
        salePrice: null,
        badge: "new",
        rating: 4.9,
        reviews: 124,
        description: "A delicate moon-inspired pendant cast in 18k gold vermeil. The Luna sits beautifully on an adjustable 16–18\" chain, making it perfect for everyday elegance. Its minimal curved silhouette catches the light gracefully whether worn alone or layered.",
        details: "18k gold vermeil over sterling silver. Adjustable chain length 16–18\". Pendant diameter: 12mm. Comes in a Veloura signature gift box. Tarnish-resistant, hypoallergenic.",
        images: [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: true,
        new: 1
    },
    {
        id: 2,
        name: "Soleil Chain Bracelet",
        category: "bracelets",
        price: 68,
        salePrice: null,
        badge: "new",
        rating: 4.8,
        reviews: 87,
        description: "A fine-link gold chain bracelet designed for stacking. The Soleil features a secure lobster clasp and an elegant oval link construction that drapes effortlessly on the wrist. Minimalist and versatile — the perfect everyday essential.",
        details: "18k gold vermeil over sterling silver. Adjustable length 6.5–7.5\". Link width: 2mm. Lobster clasp closure. Hypoallergenic.",
        images: [
            "https://images.unsplash.com/photo-1573408301185-9519f94815fc?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: true,
        new: 2
    },
    {
        id: 3,
        name: "Éclat Solitaire Ring",
        category: "rings",
        price: 76,
        salePrice: null,
        badge: null,
        rating: 4.9,
        reviews: 203,
        description: "A timeless thin band ring featuring a single hand-set cubic zirconia. The Éclat catches light from every angle and pairs beautifully with any stack. Crafted in 18k gold vermeil for lasting beauty.",
        details: "18k gold vermeil over sterling silver. 1.5mm band width. 4mm round stone (AAA cubic zirconia). Available in sizes 5–9. Hypoallergenic.",
        images: [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: ["5", "6", "7", "8", "9"],
        featured: true,
        new: 0
    },
    {
        id: 4,
        name: "Aurora Drop Earrings",
        category: "earrings",
        price: 58,
        salePrice: 42,
        badge: "sale",
        rating: 4.7,
        reviews: 56,
        description: "Elegant elongated drop earrings that frame the face beautifully. The Aurora features a geometric teardrop silhouette in 18k gold vermeil with a high-polish finish. Lightweight and comfortable for all-day wear.",
        details: "18k gold vermeil over sterling silver. Drop length: 28mm. Post fastening. Suitable for pierced ears. Hypoallergenic.",
        images: [
            "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1573408301185-9519f94815fc?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: false,
        new: 0
    },
    {
        id: 5,
        name: "Riva Layering Necklace",
        category: "necklaces",
        price: 72,
        salePrice: null,
        badge: null,
        rating: 4.8,
        reviews: 91,
        description: "An ultra-fine gold chain designed for layering. The Riva works beautifully alone or combined with our Luna pendant for an effortless stacked look. Its delicate construction makes it almost invisible — just a hint of gold.",
        details: "18k gold vermeil over sterling silver. Length: 18\". Width: 0.8mm. Spring ring clasp. Sits close to the neck for elegant layering.",
        images: [
            "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: false,
        new: 0
    },
    {
        id: 6,
        name: "Celeste Dome Ring",
        category: "rings",
        price: 64,
        salePrice: null,
        badge: "new",
        rating: 4.6,
        reviews: 43,
        description: "A sculptural dome band ring with a soft, organic silhouette. The Celeste is a modern statement piece rooted in simplicity — effortlessly elevating even the most minimal outfit. Stack it or wear it solo.",
        details: "18k gold vermeil over sterling silver. Band width: 8mm at widest. Dome height: 5mm. Available in sizes 5–9.",
        images: [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: ["5", "6", "7", "8", "9"],
        featured: false,
        new: 3
    },
    {
        id: 7,
        name: "Clio Huggies",
        category: "earrings",
        price: 52,
        salePrice: null,
        badge: null,
        rating: 4.9,
        reviews: 178,
        description: "Our bestselling huggie hoops. The Clio's smooth, tube-shaped design sits close to the earlobe for a polished, understated look. Perfect alone or paired with our Aurora drops for a curated second-piercing look.",
        details: "18k gold vermeil over sterling silver. Inner diameter: 10mm. Tube width: 2mm. Hinge closure. Hypoallergenic.",
        images: [
            "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: false,
        new: 0
    },
    {
        id: 8,
        name: "Tide Cuff Bracelet",
        category: "bracelets",
        price: 95,
        salePrice: null,
        badge: null,
        rating: 4.7,
        reviews: 62,
        description: "An open-ended cuff bracelet with a sculptural, wave-inspired silhouette. The Tide is cast in solid 18k gold vermeil and shaped to fit most wrist sizes. Minimal, architectural, and statement-worthy.",
        details: "18k gold vermeil over sterling silver. Width at widest: 10mm. Open-ended design fits most wrists. Solid construction.",
        images: [
            "https://images.unsplash.com/photo-1573408301185-9519f94815fc?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: false,
        new: 0
    },
    {
        id: 9,
        name: "Muse Choker",
        category: "necklaces",
        price: 84,
        salePrice: 66,
        badge: "sale",
        rating: 4.8,
        reviews: 49,
        description: "A dainty choker-length chain finished with a stunning central element — a oval-cut clear stone set in a minimal gold bezel. Sits at 14\" for a true choker fit, or adjust to 16\" for more versatility.",
        details: "18k gold vermeil over sterling silver. Adjustable 14–16\". Central oval stone: 8×5mm AAA cubic zirconia. Spring ring clasp.",
        images: [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: false,
        new: 0
    },
    {
        id: 10,
        name: "Stelle Stud Earrings",
        category: "earrings",
        price: 44,
        salePrice: null,
        badge: "new",
        rating: 4.9,
        reviews: 231,
        description: "The perfect everyday stud. The Stelle features a simple round motif with a polished dome finish that catches the light without overpowering. Our most-loved everyday earring — simple, versatile, and endlessly wearable.",
        details: "18k gold vermeil over sterling silver. Diameter: 8mm. Butterfly scroll fastening. Hypoallergenic.",
        images: [
            "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: false,
        new: 4
    },
    {
        id: 11,
        name: "Arc Bangle",
        category: "bracelets",
        price: 78,
        salePrice: null,
        badge: null,
        rating: 4.6,
        reviews: 38,
        description: "A slim, fluid bangle with a polished exterior and brushed interior finish. The Arc slips on easily and rests effortlessly on the wrist. Stack three for maximum impact, or wear solo for quiet sophistication.",
        details: "18k gold vermeil over sterling silver. Rigid bangle, inner diameter 6.5cm. Width: 3mm. Polished exterior, brushed interior.",
        images: [
            "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1573408301185-9519f94815fc?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: null,
        featured: false,
        new: 0
    },
    {
        id: 12,
        name: "Solstice Band",
        category: "rings",
        price: 56,
        salePrice: null,
        badge: null,
        rating: 4.7,
        reviews: 115,
        description: "An ultra-thin, seamless band ring with a high-polish finish. The Solstice is the ideal everyday ring — delicate yet durable, and perfectly suited for stacking with our Éclat or Celeste.",
        details: "18k gold vermeil over sterling silver. Band width: 1.2mm. Perfectly smooth finish. Available in sizes 5–9.",
        images: [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85&auto=format&fit=crop"
        ],
        sizes: ["5", "6", "7", "8", "9"],
        featured: false,
        new: 0
    }
];

const FEATURED_IDS = [1, 2, 3, 4, 5, 6];

function getProductById(id) {
    return PRODUCTS.find(p => p.id === parseInt(id));
}

function getFeaturedProducts() {
    return PRODUCTS.filter(p => FEATURED_IDS.includes(p.id));
}

function getProductsByCategory(cat) {
    if (!cat || cat === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === cat);
}

function formatPrice(price) {
    return `$${price.toFixed(2).replace('.00', '')}`;
}

function buildProductCard(product, options = {}) {
    const { linkPrefix = '' } = options;
    const hasDiscount = product.salePrice !== null;
    return `
    <article class="product-card fade-up" data-id="${product.id}" onclick="window.location.href='${linkPrefix}product.html?id=${product.id}'">
      <div class="product-card-img-wrap">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy"/>
        ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge === 'new' ? 'New' : 'Sale'}</span>` : ''}
        <div class="product-card-actions">
          <button class="product-card-add-btn" onclick="event.stopPropagation(); addToCartQuick(${product.id})">Add to Bag</button>
        </div>
        <button class="product-wishlist" onclick="event.stopPropagation(); toggleWishlist(this, ${product.id})" aria-label="Wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="product-card-info">
        <p class="product-card-category">${product.category}</p>
        <h3 class="product-card-name">${product.name}</h3>
        <div class="product-card-price">
          ${hasDiscount
            ? `<span class="product-price-original">${formatPrice(product.price)}</span>
               <span class="product-price-sale">${formatPrice(product.salePrice)}</span>`
            : `<span>${formatPrice(product.price)}</span>`
        }
        </div>
      </div>
    </article>
  `;
}

function toggleWishlist(btn, productId) {
    btn.classList.toggle('active');
    if (btn.classList.contains('active')) {
        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#e74c3c" stroke="#e74c3c" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
        showToast('Added to wishlist ♡');
    } else {
        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
    }
}

function addToCartQuick(productId) {
    const product = getProductById(productId);
    if (!product) return;
    addToCart(product, 1, null);
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
    <span class="toast-icon">✓</span>
    <span>${message}</span>
  `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 2800);
    });
}

// Intersection Observer for fade-up animations
function initFadeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}
