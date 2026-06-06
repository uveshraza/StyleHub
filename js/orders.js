// Orders Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadOrders();
    updateCartCount();
    setupMobileMenu();
});

// Load Orders
function loadOrders() {
    const container = document.getElementById('orders-container');
    const emptyOrders = document.getElementById('empty-orders');
    
    if (!container) return;
    
    if (orders.length === 0) {
        container.style.display = 'none';
        emptyOrders.style.display = 'block';
        return;
    }
    
    container.style.display = 'flex';
    container.className = 'orders-container';
    emptyOrders.style.display = 'none';
    
    // Sort orders by date (newest first)
    const sortedOrders = [...orders].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    container.innerHTML = sortedOrders.map(order => createOrderCard(order)).join('');
}

// Create Order Card
function createOrderCard(order) {
    const date = new Date(order.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const statusClass = order.status.toLowerCase();
    
    return `
        <div class="order-card">
            <div class="order-header">
                <div class="order-info">
                    <div class="order-info-item">
                        <label>Order ID</label>
                        <span>#${order.id}</span>
                    </div>
                    <div class="order-info-item">
                        <label>Date</label>
                        <span>${date}</span>
                    </div>
                    <div class="order-info-item">
                        <label>Items</label>
                        <span>${order.items.length} items</span>
                    </div>
                </div>
                <div class="order-status ${statusClass}">${order.status}</div>
            </div>
            <div class="order-body">
                <div class="order-items">
                    ${order.items.map(item => createOrderItem(item)).join('')}
                </div>
                <div class="order-footer">
                    <div class="order-total">
                        Total: <span>₹${order.total.toFixed(2)}</span>
                    </div>
                    <div class="order-actions">
                        <button class="btn btn-secondary" onclick="downloadInvoice(${order.id})">
                            <i class="fas fa-download"></i> Invoice
                        </button>
                        <button class="btn btn-primary" onclick="trackOrder(${order.id})">
                            <i class="fas fa-truck"></i> Track Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Create Order Item
function createOrderItem(item) {
    return `
        <div class="order-item">
            <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="order-item-details">
                <p class="order-item-name">${item.name}</p>
                <p class="order-item-variant">Size: ${item.size} | Color: ${item.color}</p>
                <p class="order-item-quantity">Quantity: ${item.quantity}</p>
                <p class="order-item-price">₹${(item.price * item.quantity).toFixed(2)}</p>
            </div>
        </div>
    `;
}

// Download Invoice
function downloadInvoice(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    // Create a simple text invoice
    const invoiceText = `
STYLEHUB - INVOICE
==================
Order ID: #${order.id}
Date: ${new Date(order.date).toLocaleDateString()}
Status: ${order.status}

SHIPPING ADDRESS
----------------
${order.shipping.firstName} ${order.shipping.lastName}
${order.shipping.address}
${order.shipping.city}, ${order.shipping.zipCode}
${order.shipping.country}

ORDER ITEMS
------------
${order.items.map(item => `
${item.name}
Size: ${item.size} | Color: ${item.color}
Qty: ${item.quantity} x ₹${item.price.toFixed(2)} = ₹${(item.price * item.quantity).toFixed(2)}
`).join('')}

ORDER SUMMARY
-------------
Subtotal: ₹${order.subtotal.toFixed(2)}
Shipping: ${order.shippingCost === 0 ? 'FREE' : '₹' + order.shippingCost.toFixed(2)}
Tax: ₹${order.tax.toFixed(2)}
--------
Total: ₹${order.total.toFixed(2)}

Thank you for shopping with StyleHub!
    `.trim();
    
    // Create and download the file
    const blob = new Blob([invoiceText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice_${order.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Invoice downloaded!');
}

// Track Order
function trackOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    // Show tracking information based on status
    let trackingMessage = '';
    
    switch(order.status) {
        case 'Processing':
            trackingMessage = 'Your order is being processed and will be shipped soon.';
            break;
        case 'Shipped':
            trackingMessage = 'Your order has been shipped and is on its way to you!';
            break;
        case 'Delivered':
            trackingMessage = 'Your order has been delivered. Enjoy your purchase!';
            break;
        case 'Cancelled':
            trackingMessage = 'This order has been cancelled.';
            break;
        default:
            trackingMessage = 'Order status: ' + order.status;
    }
    
    alert(`Order #${orderId}\n\n${trackingMessage}`);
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
