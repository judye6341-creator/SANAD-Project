// ========================================
// SHARED CART MODULE — included on every page
// ========================================
let cart = [];

function loadCart() {
    try {
        const saved = localStorage.getItem('sanadCart');
        if (saved) cart = JSON.parse(saved);
    } catch(e) { cart = []; }
    updateCartDisplay();
}

function saveCart() {
    localStorage.setItem('sanadCart', JSON.stringify(cart));
}

function addToCart(packageId, packageName, packagePrice) {
    const existing = cart.find(i => i.id === packageId);
    if (existing) {
        existing.quantity += 1;
        showCartToast(`Added another ${packageName} to cart`, 'success');
    } else {
        cart.push({ id: packageId, name: packageName, price: parseFloat(packagePrice), quantity: 1 });
        showCartToast(`${packageName} added to cart!`, 'success');
    }
    saveCart();
    updateCartDisplay();
    animateCartIcon();
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;

    const cartItemsContainer = document.getElementById('cartItems');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <small>Add some packages to get started</small>
            </div>`;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} EGP</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>`).join('');
    }

    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    if (cartTotal) cartTotal.textContent = `${total} EGP`;
}

function updateQuantity(packageId, change) {
    const item = cart.find(i => i.id === packageId);
    if (!item) return;
    const newQty = item.quantity + change;
    if (newQty <= 0) removeFromCart(packageId);
    else { item.quantity = newQty; saveCart(); updateCartDisplay(); }
}

function removeFromCart(packageId) {
    const item = cart.find(i => i.id === packageId);
    const name = item ? item.name : '';
    cart = cart.filter(i => i.id !== packageId);
    saveCart();
    updateCartDisplay();
    showCartToast(`${name} removed from cart`, 'info');
}

function clearCart() {
    if (cart.length === 0) { showCartToast('Cart is already empty', 'warning'); return; }
    if (confirm('Clear your entire cart?')) {
        cart = []; saveCart(); updateCartDisplay();
        showCartToast('Cart cleared', 'success');
    }
}

function checkout() {
    if (cart.length === 0) { showCartToast('Your cart is empty!', 'warning'); return; }
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    showCartToast(`Order placed! Total: ${total} EGP for ${count} item(s). Thank you!`, 'success');
    cart = []; saveCart(); updateCartDisplay();
    toggleCart();
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    }
}

function animateCartIcon() {
    const icon = document.querySelector('.cart-icon-container');
    if (icon) {
        icon.style.transform = 'scale(1.3)';
        setTimeout(() => icon.style.transform = 'scale(1)', 300);
    }
}

function showCartToast(message, type = 'success') {
    const existing = document.querySelector('.cart-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'cart-toast';
    toast.textContent = message;
    const colors = { error:'#e74c3c', warning:'#f39c12', info:'#376478', success:'#2ecc71' };
    toast.style.background = colors[type] || colors.success;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.parentElement && toast.remove(), 300);
    }, 3000);
}

// Cart HTML + CSS injected dynamically so every page gets a cart
function injectCartUI() {
    // Cart icon (fixed, top-right)
    if (!document.getElementById('cartIconGlobal')) {
        const icon = document.createElement('div');
        icon.id = 'cartIconGlobal';
        icon.className = 'cart-icon-container';
        icon.onclick = toggleCart;
        icon.innerHTML = `<i class="fas fa-shopping-cart"></i><span class="cart-count" id="cartCount">0</span>`;
        document.body.appendChild(icon);
    }
    // Cart sidebar
    if (!document.getElementById('cartSidebar')) {
        const sidebar = document.createElement('div');
        sidebar.className = 'cart-sidebar';
        sidebar.id = 'cartSidebar';
        sidebar.innerHTML = `
            <div class="cart-header">
                <h3><i class="fas fa-shopping-cart"></i> Your Cart</h3>
                <button class="close-cart" onclick="toggleCart()">&times;</button>
            </div>
            <div class="cart-items" id="cartItems"></div>
            <div class="cart-footer">
                <div class="cart-total"><span>Total:</span><span id="cartTotal">0 EGP</span></div>
                <button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>
                <button class="clear-cart-btn" onclick="clearCart()">Clear Cart</button>
            </div>`;
        document.body.appendChild(sidebar);
        const overlay = document.createElement('div');
        overlay.className = 'cart-overlay';
        overlay.id = 'cartOverlay';
        overlay.onclick = toggleCart;
        document.body.appendChild(overlay);
    }
    // Inject cart CSS
    if (!document.getElementById('cartStyles')) {
        const style = document.createElement('style');
        style.id = 'cartStyles';
        style.textContent = `
.cart-icon-container{position:fixed;top:20px;right:20px;z-index:2000;background:var(--accent-blue,#437818);color:#fff;width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,0.25);transition:transform .3s}
.cart-icon-container i{font-size:1.3rem}
.cart-count{position:absolute;top:-6px;right:-6px;background:#e74c3c;color:#fff;border-radius:50%;width:22px;height:22px;font-size:0.75rem;display:flex;align-items:center;justify-content:center;font-weight:700}
.cart-sidebar{position:fixed;top:0;right:-380px;width:360px;height:100vh;background:#fff;z-index:1999;box-shadow:-5px 0 30px rgba(0,0,0,0.15);display:flex;flex-direction:column;transition:right .3s ease}
.cart-sidebar.open{right:0}
.cart-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:1998;display:none}
.cart-overlay.active{display:block}
.cart-header{display:flex;justify-content:space-between;align-items:center;padding:20px;background:linear-gradient(135deg,#010047,#004621);color:#fff}
.cart-header h3{margin:0;display:flex;align-items:center;gap:10px;font-size:1.1rem}
.close-cart{background:none;border:none;color:#fff;font-size:1.8rem;cursor:pointer;line-height:1}
.cart-items{flex:1;overflow-y:auto;padding:15px}
.cart-item{display:flex;justify-content:space-between;align-items:center;background:#f8f9fa;border-radius:10px;padding:14px;margin-bottom:12px;border-left:4px solid #437818}
.cart-item-title{font-weight:600;color:#010047;font-size:.95rem}
.cart-item-price{color:#376478;font-size:.9rem;margin:4px 0}
.cart-item-quantity{display:flex;align-items:center;gap:10px}
.qty-btn{background:#010047;color:#fff;border:none;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center}
.remove-item{background:none;border:none;color:#e74c3c;cursor:pointer;font-size:1rem;padding:4px}
.empty-cart{text-align:center;padding:40px 20px;color:#799061}
.empty-cart i{font-size:3rem;margin-bottom:10px;opacity:.5;display:block}
.cart-footer{padding:20px;border-top:1px solid #eee;background:#fff}
.cart-total{display:flex;justify-content:space-between;font-weight:700;font-size:1.1rem;color:#010047;margin-bottom:15px}
.checkout-btn{width:100%;padding:14px;background:linear-gradient(135deg,#437818,#376478);color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:1rem;margin-bottom:8px}
.clear-cart-btn{width:100%;padding:10px;background:#f8f9fa;color:#704247;border:1px solid #ddd;border-radius:8px;cursor:pointer}
.cart-toast{position:fixed;bottom:30px;left:50%;transform:translateX(-50%) translateY(80px);padding:14px 28px;border-radius:8px;color:#fff;font-weight:600;z-index:3000;opacity:0;transition:all .3s ease;font-size:.95rem}
.cart-toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
        `;
        document.head.appendChild(style);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    injectCartUI();
    loadCart();
});
