// Wishlist Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadWishlist();
    updateCartCount();
    setupMobileMenu();
});

// Load Wishlist
function loadWishlist() {
    const container = document.getElementById('wishlist-items');
    const emptyWishlist = document.getElementById('empty-wishlist');
    
    if (!container) return;
    
    if (wishlist.length === 0) {
        container.style.display = 'none';
        emptyWishlist.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    container.className = 'wishlist-items';
    emptyWishlist.style.display = 'none';
    
    container.innerHTML = wishlist.map(item => createWishlistItem(item)).join('');
}

// Create Wishlist Item
function createWishlistItem(item) {
    return `
        <div class="wishlist-item">
            <div class="wishlist-item-image">
                <img src="${item.image}" alt="${item.name}">
                <div class="wishlist-item-actions">
                    <button class="wishlist-action-btn" onclick="removeFromWishlist(${item.id})" title="Remove from Wishlist">
                        <i class="fas fa-times"></i>
                    </button>
                    <button class="wishlist-action-btn" onclick="viewProduct(${item.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="wishlist-item-info">
                <p class="wishlist-item-category">${item.category}</p>
                <h3 class="wishlist-item-name">${item.name}</h3>
                <p class="wishlist-item-price">₹${item.price.toFixed(2)}</p>
                <div class="wishlist-item-buttons">
                    <button class="btn btn-primary" onclick="addToCart(${item.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn btn-secondary" onclick="removeFromWishlist(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Remove from Wishlist
function removeFromWishlist(productId) {
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        saveWishlist();
        loadWishlist();
        showNotification('Removed from wishlist');
    }
}

// View Product
function viewProduct(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            size: product.sizes[0],
            color: product.colors[0]
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Added to cart!');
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
