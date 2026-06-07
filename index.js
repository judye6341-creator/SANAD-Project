// ========================================
// CART STATE
// ========================================
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('sanadCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartDisplay();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('sanadCart', JSON.stringify(cart));
}

// ========================================
// ADD TO CART FUNCTION
// ========================================
function addToCart(packageId, packageName, packagePrice) {
    const existingItem = cart.find(item => item.id === packageId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showCartToast(`Added another ${packageName} to cart`, 'success');
    } else {
        cart.push({
            id: packageId,
            name: packageName,
            price: parseFloat(packagePrice),
            quantity: 1
        });
        showCartToast(`${packageName} added to cart!`, 'success');
    }
    
    saveCart();
    updateCartDisplay();
    animateCartIcon();
}

// ========================================
// UPDATE CART DISPLAY
// ========================================
function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
    
    const cartItemsContainer = document.getElementById('cartItems');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <small>Add some packages to get started</small>
            </div>
        `;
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
            </div>
        `).join('');
    }
    
    const cartTotal = document.getElementById('cartTotal');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) cartTotal.textContent = `${total} EGP`;
}

function updateQuantity(packageId, change) {
    const item = cart.find(item => item.id === packageId);
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
            removeFromCart(packageId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartDisplay();
        }
    }
}

function removeFromCart(packageId) {
    const item = cart.find(item => item.id === packageId);
    const itemName = item ? item.name : '';
    cart = cart.filter(item => item.id !== packageId);
    saveCart();
    updateCartDisplay();
    showCartToast(`${itemName} removed from cart`, 'info');
}

function clearCart() {
    if (cart.length === 0) {
        showCartToast('Cart is already empty', 'warning');
        return;
    }
    if (confirm('Are you sure you want to clear your entire cart?')) {
        cart = [];
        saveCart();
        updateCartDisplay();
        showCartToast('Cart cleared successfully', 'success');
    }
}

function checkout() {
    if (cart.length === 0) {
        showCartToast('Your cart is empty! Add some packages first.', 'warning');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    showCartToast(`Order placed! Total: ${total} EGP for ${itemCount} items. Thank you!`, 'success');
    
    console.log('Order placed:', {
        items: cart,
        total: total,
        timestamp: new Date().toISOString()
    });
    
    cart = [];
    saveCart();
    updateCartDisplay();
    toggleCart();
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.toggle('open');
        cartOverlay.classList.toggle('active');
    }
}

function animateCartIcon() {
    const cartIcon = document.querySelector('.cart-icon-container');
    if (cartIcon) {
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 300);
    }
}