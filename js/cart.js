// Cart Page JavaScript
let discount = 0;

document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    updateCartCount();
    setupMobileMenu();
});

// Load Cart
function loadCart() {
    const container = document.getElementById('cart-items-container');
    const emptyCart = document.getElementById('empty-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.style.display = 'none';
        emptyCart.style.display = 'block';
        checkoutBtn.style.display = 'none';
        updateOrderSummary();
        return;
    }
    
    container.style.display = 'block';
    emptyCart.style.display = 'none';
    checkoutBtn.style.display = 'block';
    
    container.innerHTML = cart.map(item => createCartItem(item)).join('');
    updateOrderSummary();
}

// Create Cart Item
function createCartItem(item) {
    return `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-variant">Size: ${item.size} | Color: ${item.color}</p>
                <p class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-selector">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', '${item.color}', -1)">-</button>
                    <input type="number" value="${item.quantity}" min="1" max="10" readonly>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, '${item.size}', '${item.color}', 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id}, '${item.size}', '${item.color}')">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `;
}

// Update Quantity
function updateQuantity(productId, size, color, change) {
    const item = cart.find(i => i.id === productId && i.size === size && i.color === color);
    
    if (!item) return;
    
    const newQuantity = item.quantity + change;
    
    if (newQuantity >= 1 && newQuantity <= 10) {
        item.quantity = newQuantity;
        saveCart();
        loadCart();
        updateCartCount();
    }
}

// Remove from Cart
function removeFromCart(productId, size, color) {
    const index = cart.findIndex(i => i.id === productId && i.size === size && i.color === color);
    
    if (index > -1) {
        cart.splice(index, 1);
        saveCart();
        loadCart();
        updateCartCount();
        showNotification('Removed from cart');
    }
}

// Update Order Summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 8300 ? 0 : 99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax - discount;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
}

// Apply Promo Code
function applyPromoCode() {
    const promoCode = document.getElementById('promo-code').value.toUpperCase();
    
    const promoCodes = {
        'SAVE10': 0.10,
        'SAVE20': 0.20,
        'STYLE30': 0.30
    };
    
    if (promoCodes[promoCode]) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        discount = subtotal * promoCodes[promoCode];
        showNotification(`Promo code applied! You saved $${discount.toFixed(2)}`);
        updateOrderSummary();
    } else {
        showNotification('Invalid promo code');
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent-color);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}
