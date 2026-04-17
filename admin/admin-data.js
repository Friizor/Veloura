/* ==========================================
   VELOURA ADMIN — Data Layer (localStorage)
   ========================================== */

const DB_KEYS = {
    products: 'veloura_admin_products',
    orders: 'veloura_admin_orders',
    items: 'veloura_admin_order_items',
    session: 'veloura_admin_session',
};

// ---- AUTH ----
const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin' };

function adminLogin(username, password) {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        sessionStorage.setItem(DB_KEYS.session, '1');
        return true;
    }
    return false;
}
function adminLogout() {
    sessionStorage.removeItem(DB_KEYS.session);
    window.location.href = 'login.html';
}
function isAdminLoggedIn() {
    return sessionStorage.getItem(DB_KEYS.session) === '1';
}
function requireAuth() {
    if (!isAdminLoggedIn()) window.location.href = 'login.html';
}

// ---- GENERIC HELPERS ----
function dbGet(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}
function dbSet(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
}
function genId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function nowISO() { return new Date().toISOString(); }
function fmtDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function fmtDateTime(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
        ' · ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}
function fmtMoney(n) {
    return '$' + parseFloat(n || 0).toFixed(2);
}

// ---- SEED DATA ----
const SEED_PRODUCTS = [
    { id: 'p1', name: 'Luna Pendant Necklace', description: 'A delicate gold pendant necklace with a crescent moon charm. Perfect for layering.', price: 89, stock_quantity: 42, image_url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=120&q=80&auto=format&fit=crop', status: 'active', created_at: '2026-01-10T09:00:00Z' },
    { id: 'p2', name: 'Soleil Stacking Ring', description: 'Minimal gold stacking ring with a sun detail. Stackable and timeless.', price: 55, stock_quantity: 78, image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=120&q=80&auto=format&fit=crop', status: 'active', created_at: '2026-01-12T10:30:00Z' },
    { id: 'p3', name: 'Riviera Chain Bracelet', description: 'A sleek gold chain bracelet with an adjustable clasp.', price: 72, stock_quantity: 35, image_url: 'https://images.unsplash.com/photo-1573408301185-9519f94815fc?w=120&q=80&auto=format&fit=crop', status: 'active', created_at: '2026-01-15T14:00:00Z' },
    { id: 'p4', name: 'Arc Drop Earrings', description: 'Sculptural arc drop earrings in matte gold. Lightweight and elegant.', price: 65, stock_quantity: 0, image_url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=120&q=80&auto=format&fit=crop', status: 'inactive', created_at: '2026-01-18T11:00:00Z' },
    { id: 'p5', name: 'Silver Hoop Earrings', description: 'Classic silver hoop earrings — minimal and versatile.', price: 48, stock_quantity: 60, image_url: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=120&q=80&auto=format&fit=crop', status: 'active', created_at: '2026-01-20T08:00:00Z' },
    { id: 'p6', name: 'Pearl Strand Necklace', description: 'Freshwater pearl strand necklace with a gold toggle clasp.', price: 120, stock_quantity: 22, image_url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=120&q=80&auto=format&fit=crop', status: 'active', created_at: '2026-01-22T15:30:00Z' },
];

const SEED_ORDERS = [
    { id: 'ORD-1001', customer_name: 'Sofia Martinez', customer_email: 'sofia@example.com', customer_phone: '+44 7911 123456', customer_address: '12 Kensington Rd, London, UK', status: 'completed', total_amount: 144, created_at: '2026-02-01T10:00:00Z' },
    { id: 'ORD-1002', customer_name: 'Amara Kwesi', customer_email: 'amara@example.com', customer_phone: '+1 917 555 0102', customer_address: '5 Park Ave, New York, USA', status: 'completed', total_amount: 89, created_at: '2026-02-05T14:22:00Z' },
    { id: 'ORD-1003', customer_name: 'Léa Rousseau', customer_email: 'lea@example.com', customer_phone: '+33 6 12 34 56 78', customer_address: '8 Rue de Rivoli, Paris, France', status: 'shipped', total_amount: 120, created_at: '2026-02-10T09:45:00Z' },
    { id: 'ORD-1004', customer_name: 'Nour Hassan', customer_email: 'nour@example.com', customer_phone: '+971 50 123 4567', customer_address: 'Al Wasl Rd, Dubai, UAE', status: 'pending', total_amount: 55, created_at: '2026-02-14T17:00:00Z' },
    { id: 'ORD-1005', customer_name: 'Mia Chen', customer_email: 'mia@example.com', customer_phone: '+65 9123 4567', customer_address: '10 Orchard Blvd, Singapore', status: 'pending', total_amount: 185, created_at: '2026-02-18T11:30:00Z' },
    { id: 'ORD-1006', customer_name: 'Isabelle Morin', customer_email: 'isabelle@example.com', customer_phone: '+1 514 555 0199', customer_address: '3 Rue Saint-Paul, Montreal, Canada', status: 'completed', total_amount: 65, created_at: '2026-02-20T08:15:00Z' },
];

const SEED_ITEMS = [
    { id: 'oi1', order_id: 'ORD-1001', product_id: 'p1', product_name: 'Luna Pendant Necklace', unit_price: 89, quantity: 1, line_total: 89 },
    { id: 'oi2', order_id: 'ORD-1001', product_id: 'p3', product_name: 'Riviera Chain Bracelet', unit_price: 72, quantity: 1, line_total: 55 },
    { id: 'oi3', order_id: 'ORD-1002', product_id: 'p1', product_name: 'Luna Pendant Necklace', unit_price: 89, quantity: 1, line_total: 89 },
    { id: 'oi4', order_id: 'ORD-1003', product_id: 'p6', product_name: 'Pearl Strand Necklace', unit_price: 120, quantity: 1, line_total: 120 },
    { id: 'oi5', order_id: 'ORD-1004', product_id: 'p2', product_name: 'Soleil Stacking Ring', unit_price: 55, quantity: 1, line_total: 55 },
    { id: 'oi6', order_id: 'ORD-1005', product_id: 'p5', product_name: 'Silver Hoop Earrings', unit_price: 48, quantity: 1, line_total: 48 },
    { id: 'oi7', order_id: 'ORD-1005', product_id: 'p2', product_name: 'Soleil Stacking Ring', unit_price: 55, quantity: 1, line_total: 55 },
    { id: 'oi8', order_id: 'ORD-1005', product_id: 'p1', product_name: 'Luna Pendant Necklace', unit_price: 89, quantity: 1, line_total: 89 },
    { id: 'oi9', order_id: 'ORD-1006', product_id: 'p4', product_name: 'Arc Drop Earrings', unit_price: 65, quantity: 1, line_total: 65 },
];

function seedIfEmpty() {
    if (!dbGet(DB_KEYS.products)) dbSet(DB_KEYS.products, SEED_PRODUCTS);
    if (!dbGet(DB_KEYS.orders)) dbSet(DB_KEYS.orders, SEED_ORDERS);
    if (!dbGet(DB_KEYS.items)) dbSet(DB_KEYS.items, SEED_ITEMS);
}

// ---- PRODUCTS CRUD ----
function getProducts() { return dbGet(DB_KEYS.products) || []; }
function saveProducts(arr) { dbSet(DB_KEYS.products, arr); }

function createProduct(data) {
    const products = getProducts();
    const product = { id: 'p' + genId(), ...data, created_at: nowISO() };
    products.unshift(product);
    saveProducts(products);
    return product;
}
function updateProduct(id, data) {
    const products = getProducts().map(p => p.id === id ? { ...p, ...data } : p);
    saveProducts(products);
}
function deleteProduct(id) {
    saveProducts(getProducts().filter(p => p.id !== id));
}
function getProduct(id) { return getProducts().find(p => p.id === id) || null; }

// ---- ORDERS CRUD ----
function getOrders() { return dbGet(DB_KEYS.orders) || []; }
function saveOrders(arr) { dbSet(DB_KEYS.orders, arr); }

function createOrder(data, items) {
    const orders = getOrders();
    const allItems = getOrderItems();
    const id = 'ORD-' + (1000 + orders.length + 1);
    const lineItems = items.map((it, i) => ({
        id: 'oi' + genId() + i,
        order_id: id,
        product_id: it.product_id,
        product_name: it.product_name,
        unit_price: it.unit_price,
        quantity: it.quantity,
        line_total: it.unit_price * it.quantity
    }));
    const total_amount = lineItems.reduce((s, it) => s + it.line_total, 0);
    const order = { id, ...data, total_amount, status: 'pending', created_at: nowISO() };
    orders.unshift(order);
    saveOrders(orders);
    dbSet(DB_KEYS.items, [...allItems, ...lineItems]);
    return order;
}
function updateOrderStatus(id, status) {
    saveOrders(getOrders().map(o => o.id === id ? { ...o, status } : o));
}
function getOrder(id) { return getOrders().find(o => o.id === id) || null; }

// ---- ORDER ITEMS ----
function getOrderItems() { return dbGet(DB_KEYS.items) || []; }
function getItemsForOrder(orderId) { return getOrderItems().filter(i => i.order_id === orderId); }

// ---- STATS ----
function getStats() {
    const products = getProducts();
    const orders = getOrders();
    const completed = orders.filter(o => o.status === 'completed');
    const revenue = completed.reduce((s, o) => s + parseFloat(o.total_amount || 0), 0);
    const avgOrder = completed.length ? revenue / completed.length : 0;
    return {
        totalProducts: products.length,
        activeProducts: products.filter(p => p.status === 'active').length,
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.status === 'pending').length,
        shippedOrders: orders.filter(o => o.status === 'shipped').length,
        completedOrders: completed.length,
        revenue, avgOrder
    };
}

// ---- TOAST ----
function showToast(msg, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const icons = {
        success: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>`,
        error: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
        warning: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    };
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<span class="toast-icon">${icons[type] || icons.success}</span><span>${msg}</span>`;
    container.appendChild(t);
    requestAnimationFrame(() => { requestAnimationFrame(() => { t.classList.add('show'); }); });
    setTimeout(() => {
        t.classList.remove('show');
        setTimeout(() => t.remove(), 300);
    }, 3500);
}

// ---- MODAL HELPERS ----
function openModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.remove('open'); document.body.style.overflow = ''; }
}
function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
}

// ---- CONFIRM UTIL ----
let _confirmCallback = null;
function showConfirm(title, desc, onConfirm, type = 'danger') {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmDesc').textContent = desc;
    const icon = document.getElementById('confirmIconWrap');
    if (icon) icon.className = `confirm-icon ${type}`;
    _confirmCallback = onConfirm;
    openModal('confirmModal');
}
function bindConfirmModal() {
    const modal = document.getElementById('confirmModal');
    if (!modal) return;
    document.getElementById('confirmOk').onclick = () => {
        if (_confirmCallback) { _confirmCallback(); _confirmCallback = null; }
        closeModal('confirmModal');
    };
    document.getElementById('confirmCancel').onclick = () => closeModal('confirmModal');
    modal.addEventListener('click', e => { if (e.target === modal) closeModal('confirmModal'); });
}

// ---- SIDEBAR MOBILE ----
function initSidebar() {
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (!hamburger || !sidebar) return;
    function open() {
        sidebar.classList.add('open');
        if (overlay) overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function close() {
        sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('open');
        document.body.style.overflow = '';
    }
    hamburger.addEventListener('click', open);
    if (overlay) overlay.addEventListener('click', close);
}

// ---- DROPDOWN ----
function initDropdowns() {
    document.addEventListener('click', e => {
        const btn = e.target.closest('[data-dropdown]');
        if (btn) {
            const target = document.getElementById(btn.dataset.dropdown);
            if (target) {
                const isOpen = target.classList.contains('open');
                document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
                if (!isOpen) target.classList.add('open');
            }
        } else if (!e.target.closest('.dropdown-menu')) {
            document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
        }
    });
}

// ---- STATUS BADGE ----
function statusBadge(status) {
    const map = {
        active: '<span class="badge badge-active">Active</span>',
        inactive: '<span class="badge badge-inactive">Inactive</span>',
        pending: '<span class="badge badge-pending">Pending</span>',
        shipped: '<span class="badge badge-shipped">Shipped</span>',
        completed: '<span class="badge badge-completed">Completed</span>',
    };
    return map[status] || `<span class="badge">${status}</span>`;
}

// ---- INIT ----
seedIfEmpty();
