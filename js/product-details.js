// Product Details Page JavaScript
let currentProduct = null;
let selectedSize = null;
let selectedColor = null;

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProductDetails(productId);
    } else {
        window.location.href = 'shop.html';
    }
    
    updateCartCount();
    setupMobileMenu();
});

// Load Product Details
function loadProductDetails(productId) {
    currentProduct = products.find(p => p.id === productId);
    
    if (!currentProduct) {
        window.location.href = 'shop.html';
        return;
    }
    
    // Update breadcrumb
    document.getElementById('breadcrumb-product').textContent = currentProduct.name;
    
    // Update product info
    document.getElementById('product-category').textContent = currentProduct.category;
    document.getElementById('product-name').textContent = currentProduct.name;
    document.getElementById('product-price').textContent = `₹${currentProduct.price.toFixed(2)}`;
    document.getElementById('product-description').textContent = currentProduct.description;
    
    // Update rating
    document.getElementById('product-rating').innerHTML = `
        ${generateStars(currentProduct.rating)}
        <span>(${currentProduct.reviews} reviews)</span>
    `;
    
    // Update main image
    document.getElementById('main-product-image').src = currentProduct.image;
    
    // Load thumbnails (using same image for demo)
    const thumbnails = document.getElementById('thumbnail-images');
    thumbnails.innerHTML = `
        <div class="thumbnail active" onclick="changeMainImage('${currentProduct.image}', this)">
            <img src="${currentProduct.image}" alt="Thumbnail 1">
        </div>
        <div class="thumbnail" onclick="changeMainImage('${currentProduct.image}', this)">
            <img src="${currentProduct.image}" alt="Thumbnail 2">
        </div>
        <div class="thumbnail" onclick="changeMainImage('${currentProduct.image}', this)">
            <img src="${currentProduct.image}" alt="Thumbnail 3">
        </div>
        <div class="thumbnail" onclick="changeMainImage('${currentProduct.image}', this)">
            <img src="${currentProduct.image}" alt="Thumbnail 4">
        </div>
    `;
    
    // Load size options
    const sizeOptions = document.getElementById('size-options');
    sizeOptions.innerHTML = currentProduct.sizes.map((size, index) => `
        <div class="size-option ${index === 0 ? 'active' : ''}" onclick="selectSize('${size}', this)">
            ${size}
        </div>
    `).join('');
    
    selectedSize = currentProduct.sizes[0];
    
    // Load color options
    const colorOptions = document.getElementById('color-options');
    colorOptions.innerHTML = currentProduct.colors.map((color, index) => `
        <div class="color-option ${index === 0 ? 'active' : ''}" 
             style="background-color: ${getColorCode(color)}" 
             onclick="selectColor('${color}', this)"
             title="${color}">
        </div>
    `).join('');
    
    selectedColor = currentProduct.colors[0];
    
    // Load related products
    loadRelatedProducts(currentProduct);
}

// Get Color Code
function getColorCode(colorName) {
    const colorMap = {
        'White': '#ffffff',
        'Black': '#000000',
        'Red': '#e94560',
        'Blue': '#3498db',
        'Green': '#2ecc71',
        'Yellow': '#f1c40f',
        'Pink': '#e91e63',
        'Purple': '#9b59b6',
        'Gray': '#95a5a6',
        'Brown': '#8b4513',
        'Beige': '#f5f5dc',
        'Cream': '#fffdd0',
        'Navy': '#000080',
        'Khaki': '#c3b091',
        'Light Blue': '#add8e6',
        'Multi': 'linear-gradient(45deg, #e94560, #3498db, #2ecc71)',
        'Floral': 'linear-gradient(45deg, #e91e63, #9b59b6, #f1c40f)',
        'Solid': '#34495e',
        'Striped': 'repeating-linear-gradient(45deg, #3498db, #3498db 10px, #ffffff 10px, #ffffff 20px)',
        'Silver': '#c0c0c0',
        'Gold': '#ffd700',
        'Rose Gold': '#b76e79'
    };
    
    return colorMap[colorName] || '#cccccc';
}

// Change Main Image
function changeMainImage(imageSrc, thumbnail) {
    document.getElementById('main-product-image').src = imageSrc;
    
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Select Size
function selectSize(size, element) {
    selectedSize = size;
    
    document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('active'));
    element.classList.add('active');
}

// Select Color
function selectColor(color, element) {
    selectedColor = color;
    
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
    element.classList.add('active');
}

// Increase Quantity
function increaseQuantity() {
    const input = document.getElementById('quantity');
    const currentValue = parseInt(input.value);
    
    if (currentValue < 10) {
        input.value = currentValue + 1;
    }
}

// Decrease Quantity
function decreaseQuantity() {
    const input = document.getElementById('quantity');
    const currentValue = parseInt(input.value);
    
    if (currentValue > 1) {
        input.value = currentValue - 1;
    }
}

// Add to Cart from Details
function addToCartFromDetails() {
    const quantity = parseInt(document.getElementById('quantity').value);
    
    const existingItem = cart.find(item => 
        item.id === currentProduct.id && 
        item.size === selectedSize && 
        item.color === selectedColor
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.image,
            quantity: quantity,
            size: selectedSize,
            color: selectedColor
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Added to cart!');
}

// Toggle Wishlist from Details
function toggleWishlistFromDetails() {
    const index = wishlist.findIndex(item => item.id === currentProduct.id);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist');
    } else {
        wishlist.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.image,
            category: currentProduct.category
        });
        showNotification('Added to wishlist!');
    }
    
    saveWishlist();
}

// Load Related Products
function loadRelatedProducts(product) {
    const container = document.getElementById('related-products');
    if (!container) return;
    
    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);
    
    container.innerHTML = relatedProducts.map(p => createProductCard(p)).join('');
}

// Generate Stars
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Create Product Card
function createProductCard(product) {
    const isInWishlist = wishlist.some(item => item.id === product.id);
    const heartClass = isInWishlist ? 'fas' : 'far';
    
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-actions">
                    <button class="product-action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="product-action-btn" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="${heartClass} fa-heart"></i>
                    </button>
                    <button class="product-action-btn" onclick="viewProduct(${product.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹${product.price.toFixed(2)}</p>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
            </div>
        </div>
    `;
}
