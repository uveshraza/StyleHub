// Shop Page JavaScript
let currentPage = 1;
const productsPerPage = 8;
let filteredProducts = [...products];

document.addEventListener('DOMContentLoaded', function() {
    loadShopProducts();
    updateCartCount();
    setupMobileMenu();
    setupFilters();
    setupSort();
    setupSearch();
    setupPriceRange();
});

// Load Shop Products
function loadShopProducts() {
    const container = document.getElementById('shop-products');
    const countElement = document.getElementById('products-count');
    
    if (!container) return;
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const pageProducts = filteredProducts.slice(startIndex, endIndex);
    
    container.innerHTML = pageProducts.map(product => createProductCard(product)).join('');
    countElement.textContent = filteredProducts.length;
    
    updatePagination();
}

// Create Product Card (reused from main.js)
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

// Update Pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const paginationNumbers = document.getElementById('pagination-numbers');
    
    if (!paginationNumbers) return;
    
    let html = '';
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="pagination-number ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    paginationNumbers.innerHTML = html;
}

// Change Page
function changePage(direction) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (direction === 'prev' && currentPage > 1) {
        currentPage--;
    } else if (direction === 'next' && currentPage < totalPages) {
        currentPage++;
    }
    
    loadShopProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Go to Specific Page
function goToPage(page) {
    currentPage = page;
    loadShopProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Setup Filters
function setupFilters() {
    const categoryFilters = document.querySelectorAll('.category-filter');
    const ratingFilters = document.querySelectorAll('.rating-filter');
    
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', applyFilters);
    });
    
    ratingFilters.forEach(filter => {
        filter.addEventListener('change', applyFilters);
    });
}

// Apply Filters
function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(filter => filter.value);
    
    const selectedRating = document.querySelector('.rating-filter:checked')?.value || 0;
    const maxPrice = parseInt(document.getElementById('price-range')?.value || 16600);
    
    filteredProducts = products.filter(product => {
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false;
        }
        
        // Rating filter
        if (selectedRating > 0 && product.rating < selectedRating) {
            return false;
        }
        
        // Price filter
        if (product.price > maxPrice) {
            return false;
        }
        
        return true;
    });
    
    currentPage = 1;
    loadShopProducts();
}

// Reset Filters
function resetFilters() {
    document.querySelectorAll('.category-filter').forEach(filter => {
        filter.checked = false;
    });
    
    document.querySelectorAll('.rating-filter').forEach(filter => {
        filter.checked = false;
    });
    
    document.querySelector('.rating-filter[value="0"]').checked = true;
    
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.value = 16600;
        document.getElementById('price-value').textContent = '₹16,600';
    }
    
    document.getElementById('search-input').value = '';
    document.getElementById('sort-select').value = 'default';
    
    filteredProducts = [...products];
    currentPage = 1;
    loadShopProducts();
}

// Setup Sort
function setupSort() {
    const sortSelect = document.getElementById('sort-select');
    if (!sortSelect) return;
    
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        
        switch(sortValue) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                filteredProducts.sort((a, b) => b.id - a.id);
                break;
            default:
                filteredProducts = [...products];
        }
        
        currentPage = 1;
        loadShopProducts();
    });
}

// Setup Search
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        if (searchTerm === '') {
            filteredProducts = [...products];
        } else {
            filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
        }
        
        currentPage = 1;
        loadShopProducts();
    });
}

// Setup Price Range
function setupPriceRange() {
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    
    if (!priceRange || !priceValue) return;
    
    priceRange.addEventListener('input', function() {
        priceValue.textContent = '₹' + parseInt(this.value).toLocaleString();
    });
    
    priceRange.addEventListener('change', applyFilters);
}
