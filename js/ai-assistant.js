// AI Assistant Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadRecommendations();
    updateCartCount();
    setupMobileMenu();
});

// Load Recommendations
function loadRecommendations() {
    const container = document.getElementById('recommended-products');
    if (!container) return;
    
    // Get random products as recommendations
    const recommended = products.sort(() => 0.5 - Math.random()).slice(0, 4);
    
    container.innerHTML = recommended.map(product => `
        <div class="recommended-product" onclick="viewProduct(${product.id})">
            <div class="recommended-product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="recommended-product-info">
                <p class="recommended-product-name">${product.name}</p>
                <p class="recommended-product-price">₹${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

// Send Message
function sendMessage(event) {
    event.preventDefault();
    
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Generate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessage(response, 'ai');
    }, 1000);
}

// Add Message to Chat
function addMessage(content, type) {
    const container = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const avatarIcon = type === 'ai' ? 'fa-robot' : 'fa-user';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas ${avatarIcon}"></i>
        </div>
        <div class="message-content">
            <p>${content}</p>
        </div>
    `;
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

// Generate AI Response
function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Product recommendations
    if (lowerMessage.includes('recommend') || lowerMessage.includes('suggestion') || lowerMessage.includes('suggest')) {
        const category = extractCategory(lowerMessage);
        if (category) {
            const categoryProducts = products.filter(p => p.category.toLowerCase() === category);
            if (categoryProducts.length > 0) {
                const product = categoryProducts[Math.floor(Math.random() * categoryProducts.length)];
                return `Based on your interest in ${category}, I'd recommend our <strong>${product.name}</strong>! It's priced at ₹${product.price.toFixed(2)} and has a ${product.rating}★ rating. Would you like to see more details?`;
            }
        }
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        return `I'd recommend checking out our <strong>${randomProduct.name}</strong>! It's one of our popular items in the ${randomProduct.category} category, priced at ₹${randomProduct.price.toFixed(2)}.`;
    }
    
    // Trending products
    if (lowerMessage.includes('trending') || lowerMessage.includes('popular') || lowerMessage.includes('hot')) {
        const trending = products.filter(p => p.trending);
        const product = trending[Math.floor(Math.random() * trending.length)];
        return `Our trending item right now is the <strong>${product.name}</strong>! It's been getting a lot of attention and has a ${product.rating}★ rating from ${product.reviews} reviews. Would you like to add it to your cart?`;
    }
    
    // Outfit ideas
    if (lowerMessage.includes('outfit') || lowerMessage.includes('style') || lowerMessage.includes('wear')) {
        const outfitIdeas = [
            "For a casual look, try pairing our Classic White Shirt with slim-fit chinos and leather belt. It's perfect for both work and weekends!",
            "Create a stylish summer outfit with our Floral Summer Dress paired with comfortable running shoes. Add a silk scarf for an elegant touch!",
            "For a trendy urban look, combine our Denim Jacket with a casual t-shirt and our popular sneakers. Don't forget accessories!",
            "Elevate your office style with our Elegant Blouse paired with slim-fit chinos. Complete the look with our leather belt and wrist watch."
        ];
        return outfitIdeas[Math.floor(Math.random() * outfitIdeas.length)];
    }
    
    // Help
    if (lowerMessage.includes('help') || lowerMessage.includes('assist') || lowerMessage.includes('what can you do')) {
        return "I can help you with:\n• Finding product recommendations based on your preferences\n• Showing you trending items\n• Suggesting outfit ideas\n• Answering questions about our products\n• Providing style tips\n\nJust ask me anything!";
    }
    
    // Price inquiries
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('expensive')) {
        return "Our products range from ₹2,489 to ₹12,449. We offer free shipping on orders over ₹8,300. Would you like me to show you products in a specific price range?";
    }
    
    // Size inquiries
    if (lowerMessage.includes('size') || lowerMessage.includes('fit')) {
        return "We offer a wide range of sizes from XS to XL for most items, and specific sizes for shoes (6-12) and pants (28-36). You can find detailed size information on each product page. Would you like help with a specific product?";
    }
    
    // Shipping
    if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery')) {
        return "We offer standard shipping (5-7 business days) for ₹830, and free shipping on orders over ₹8,300. Express shipping (2-3 business days) is available for ₹1,660.";
    }
    
    // Returns
    if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
        return "We offer a 30-day return policy for all items in their original condition. You can initiate a return from your Orders page. Would you like more details?";
    }
    
    // Greeting
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! I'm here to help you find the perfect fashion items. What can I assist you with today?";
    }
    
    // Default response
    const defaultResponses = [
        "That's a great question! I'd be happy to help you find what you're looking for. Could you tell me more about what you have in mind?",
        "I'm here to help with your fashion needs! Would you like product recommendations, style tips, or information about our store?",
        "Let me help you with that! Are you looking for something specific, or would you like me to show you some popular items?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Extract Category from Message
function extractCategory(message) {
    const categories = ['men', 'accessories', 'shoes'];
    for (const category of categories) {
        if (message.includes(category)) {
            return category;
        }
    }
    return null;
}

// Quick Action
function quickAction(action) {
    const input = document.getElementById('user-input');
    
    switch(action) {
        case 'recommend':
            input.value = 'Can you recommend some products for me?';
            break;
        case 'trending':
            input.value = 'What items are trending right now?';
            break;
        case 'outfit':
            input.value = 'Can you give me some outfit ideas?';
            break;
        case 'help':
            input.value = 'What can you help me with?';
            break;
    }
    
    input.focus();
}

// View Product
function viewProduct(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}
