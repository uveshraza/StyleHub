// Checkout Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadOrderSummary();
    updateCartCount();
    setupMobileMenu();
    setupPaymentMethodToggle();
    setupCardFormatting();
});

// Load Order Summary
function loadOrderSummary() {
    const container = document.getElementById('order-items');
    
    if (!container) return;
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    container.innerHTML = cart.map(item => createOrderItem(item)).join('');
    updateOrderTotals();
    
    // Pre-fill user data if available
    if (user.name) {
        const names = user.name.split(' ');
        document.getElementById('firstName').value = names[0] || '';
        document.getElementById('lastName').value = names[1] || '';
    }
    if (user.email) document.getElementById('email').value = user.email;
    if (user.phone) document.getElementById('phone').value = user.phone;
    if (user.address) document.getElementById('address').value = user.address;
    if (user.city) document.getElementById('city').value = user.city;
    if (user.zipCode) document.getElementById('zipCode').value = user.zipCode;
    if (user.country) document.getElementById('country').value = user.country;
}

// Create Order Item
function createOrderItem(item) {
    return `
        <div class="order-item">
            <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="order-item-info">
                <p class="order-item-name">${item.name}</p>
                <p class="order-item-variant">Size: ${item.size} | Color: ${item.color}</p>
                <p class="order-item-quantity">Qty: ${item.quantity}</p>
                <p class="order-item-price">₹${(item.price * item.quantity).toFixed(2)}</p>
            </div>
        </div>
    `;
}

// Update Order Totals
function updateOrderTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 8300 ? 0 : 99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
}

// Setup Payment Method Toggle
function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetails = document.getElementById('card-details');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.classList.remove('hidden');
            } else {
                cardDetails.classList.add('hidden');
            }
        });
    });
}

// Setup Card Formatting
function setupCardFormatting() {
    const cardNumber = document.getElementById('cardNumber');
    const expiryDate = document.getElementById('expiryDate');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    if (expiryDate) {
        expiryDate.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2);
            }
            e.target.value = value;
        });
    }
}

// Place Order
function placeOrder(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zipCode: document.getElementById('zipCode').value,
        country: document.getElementById('country').value,
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value
    };
    
    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone ||
        !formData.address || !formData.city || !formData.zipCode || !formData.country) {
        showNotification('Please fill in all required fields');
        return;
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    // Create order
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        shipping: formData,
        paymentMethod: formData.paymentMethod,
        subtotal: subtotal,
        shippingCost: shipping,
        tax: tax,
        total: total,
        status: 'Processing'
    };
    
    // Save order
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Save user data
    user.name = `${formData.firstName} ${formData.lastName}`;
    user.email = formData.email;
    user.phone = formData.phone;
    user.address = formData.address;
    user.city = formData.city;
    user.zipCode = formData.zipCode;
    user.country = formData.country;
    localStorage.setItem('user', JSON.stringify(user));
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    
    // Show success message and redirect
    showNotification('Order placed successfully!');
    
    setTimeout(() => {
        window.location.href = 'orders.html';
    }, 1500);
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
