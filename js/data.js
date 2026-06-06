// Product Data
const products = [
    {
        id: 1,
        name: "Classic White Shirt",
        price: 4149,
        category: "Men",
        image: "white-shirt.jpg",
        rating: 4.5,
        reviews: 128,
        description: "A timeless classic white shirt made from premium cotton. Perfect for both casual and formal occasions.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Light Blue"],
        trending: true,
        featured: true
    },
    {
        id: 3,
        name: "Denim Jacket",
        price: 7469,
        category: "Men",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        rating: 4.6,
        reviews: 189,
        description: "Classic denim jacket with modern fit. Perfect layering piece for any season.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Blue", "Black"],
        trending: false,
        featured: true
    },
    {
        id: 5,
        name: "Leather Belt",
        price: 2904,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        rating: 4.7,
        reviews: 312,
        description: "Premium leather belt with classic buckle. Durable and stylish.",
        sizes: ["One Size"],
        colors: ["Brown", "Black"],
        trending: false,
        featured: true
    },
    {
        id: 6,
        name: "Running Shoes",
        price: 10789,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        rating: 4.9,
        reviews: 423,
        description: "High-performance running shoes with advanced cushioning technology.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        colors: ["Red", "Black", "White"],
        trending: true,
        featured: true
    },
    {
        id: 7,
        name: "Casual Sneakers",
        price: 6639,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
        rating: 4.5,
        reviews: 278,
        description: "Comfortable casual sneakers for everyday wear. Stylish and practical.",
        sizes: ["6", "7", "8", "9", "10"],
        colors: ["White", "Gray", "Black"],
        trending: false,
        featured: false
    },
    {
        id: 9,
        name: "Slim Fit Chinos",
        price: 4564,
        category: "Men",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
        rating: 4.4,
        reviews: 198,
        description: "Modern slim fit chinos in versatile colors. Comfortable stretch fabric.",
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["Khaki", "Navy", "Black"],
        trending: false,
        featured: false
    },
    {
        id: 11,
        name: "Wrist Watch",
        price: 12449,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
        rating: 4.8,
        reviews: 289,
        description: "Elegant wrist watch with premium leather strap. Water-resistant and durable.",
        sizes: ["One Size"],
        colors: ["Silver", "Gold", "Rose Gold"],
        trending: false,
        featured: true
    },
    {
        id: 13,
        name: "Polo T-Shirt",
        price: 2489,
        category: "Men",
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400",
        rating: 4.6,
        reviews: 156,
        description: "Classic polo t-shirt made from breathable cotton. Perfect for casual outings.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Black", "Navy", "Red"],
        trending: true,
        featured: true
    },
    {
        id: 14,
        name: "Formal Blazer",
        price: 12449,
        category: "Men",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
        rating: 4.7,
        reviews: 234,
        description: "Premium formal blazer for professional occasions. Tailored fit with elegant design.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Navy", "Gray"],
        trending: false,
        featured: true
    },
    {
        id: 15,
        name: "Cargo Pants",
        price: 5394,
        category: "Men",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400",
        rating: 4.3,
        reviews: 189,
        description: "Comfortable cargo pants with multiple pockets. Perfect for outdoor activities.",
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["Khaki", "Black", "Olive"],
        trending: true,
        featured: false
    },
    {
        id: 16,
        name: "Sunglasses",
        price: 3320,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
        rating: 4.5,
        reviews: 267,
        description: "Stylish aviator sunglasses with UV protection. Perfect for sunny days.",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Silver"],
        trending: true,
        featured: false
    },
    {
        id: 17,
        name: "Hoodie",
        price: 4149,
        category: "Men",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
        rating: 4.6,
        reviews: 312,
        description: "Comfortable cotton hoodie with kangaroo pocket. Perfect for casual wear.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Gray", "Navy", "White"],
        trending: true,
        featured: true
    },
    {
        id: 18,
        name: "Sports Shoes",
        price: 8300,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
        rating: 4.7,
        reviews: 289,
        description: "Lightweight sports shoes for training and everyday activities. Breathable mesh upper.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        colors: ["Black", "White", "Blue"],
        trending: true,
        featured: false
    },
    {
        id: 19,
        name: "Wallet",
        price: 2075,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
        rating: 4.4,
        reviews: 178,
        description: "Premium leather wallet with multiple card slots. Slim and elegant design.",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Tan"],
        trending: false,
        featured: false
    },
    {
        id: 20,
        name: "T-Shirt",
        price: 1659,
        category: "Men",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        rating: 4.5,
        reviews: 423,
        description: "Basic cotton t-shirt for everyday comfort. Soft and breathable fabric.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Black", "Gray", "Navy"],
        trending: true,
        featured: true
    }
];

// Cart Data (stored in localStorage)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Wishlist Data (stored in localStorage)
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Orders Data (stored in localStorage)
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// User Data (stored in localStorage)
let user = JSON.parse(localStorage.getItem('user')) || {
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    country: ""
};
