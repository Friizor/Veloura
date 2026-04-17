// ==========================================
// VELOURA — Cart Module
// ==========================================

let cart = JSON.parse(localStorage.getItem('veloura_cart') || '[]');

function saveCart() {
    localStorage.setItem('veloura_cart', JSON.stringify(cart));
}

function addToCart(product, qty = 1, size = null) {
    const key = size ? `${product.id}-${size}` : `${product.id}`;
    const existing = cart.find(i => i.key === key);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            key,
            id: product.id,
            name: product.name,
            price: product.salePrice || product.price,
            image: product.images[0],
            size,
            qty
        });
    }
    saveCart();
    renderCart();
    updateCartCount();
    openCartDrawer();
    showToast(`${product.name} added to bag`);
}

function removeFromCart(key) {
    cart = cart.filter(i => i.key !== key);
    saveCart();
    renderCart();
    updateCartCount();
}

function updateQty(key, delta) {
    const item = cart.find(i => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(key);
        return;
    }
    saveCart();
    renderCart();
    updateCartCount();
}

function renderCart() {
    const empty = document.getElementById('cartEmpty');
    const itemsEl = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');
    if (!itemsEl) return;

    if (cart.length === 0) {
        if (empty) empty.style.display = 'flex';
        if (itemsEl) itemsEl.innerHTML = '';
        if (footer) footer.style.display = 'none';
        return;
    }

    if (empty) empty.style.display = 'none';
    if (footer) footer.style.display = 'block';

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    if (totalEl) totalEl.textContent = formatPrice(total);

    itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item" data-key="${item.key}">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}" loading="lazy"/>
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}${item.size ? ` (Size ${item.size})` : ''}</p>
        <p class="cart-item-price">${formatPrice(item.price)}</p>
        <div class="cart-item-qty">
          <button class="cart-qty-btn" onclick="updateQty('${item.key}', -1)" aria-label="Decrease">−</button>
          <span class="cart-qty-num">${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateQty('${item.key}', 1)" aria-label="Increase">+</button>
          <button class="cart-item-remove" onclick="removeFromCart('${item.key}')" aria-label="Remove">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

function updateCartCount() {
    const total = cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('#cartCount').forEach(el => {
        el.textContent = total;
        el.classList.toggle('visible', total > 0);
    });
}

function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.classList.add('no-scroll');
}

function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.classList.remove('no-scroll');
}

// Init cart UI
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    updateCartCount();

    const cartBtn = document.getElementById('cartBtn');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');

    if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);
    if (cartClose) cartClose.addEventListener('click', closeCartDrawer);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);
});
