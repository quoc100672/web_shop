class Product {
    constructor(id, name, price, description, image, featured = false, category = 'electronics', tags = []) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.image = image;
        this.featured = featured;
        this.category = category;
        this.tags = tags;
    }

    // Sample product data (in a real app, this would come from a database)
    static getProducts() {
        return [
            new Product(1, 'Laptop Gaming ROG', 25000000, 'High-performance gaming laptop with RTX 4080 graphics', '/images/laptop.jpg', true, 'computers', ['gaming', 'laptop', 'asus', 'rtx']),
            new Product(2, 'iPhone 15 Pro Max', 32000000, 'Latest iPhone with titanium design and advanced camera system', '/images/phone.jpg', true, 'phones', ['apple', 'iphone', 'smartphone', 'camera']),
            new Product(3, 'Sony WH-1000XM5', 8000000, 'Industry-leading noise canceling wireless headphones', '/images/headphones.jpg', false, 'audio', ['sony', 'headphones', 'wireless', 'noise-canceling']),
            new Product(4, 'Apple Watch Series 9', 12000000, 'Advanced smartwatch with health monitoring and fitness tracking', '/images/watch.jpg', true, 'wearables', ['apple', 'smartwatch', 'fitness', 'health']),
            new Product(5, 'iPad Pro 12.9"', 28000000, 'Professional tablet with M2 chip for creative work', '/images/tablet.jpg', false, 'tablets', ['apple', 'ipad', 'tablet', 'creative']),
            new Product(6, 'Logitech G Pro X', 3500000, 'Professional gaming mouse with HERO 25K sensor', '/images/mouse.jpg', false, 'accessories', ['logitech', 'gaming', 'mouse', 'esports']),
            new Product(7, 'Samsung 4K Monitor', 15000000, '32-inch 4K UHD monitor for productivity and gaming', '/images/monitor.jpg', false, 'monitors', ['samsung', 'monitor', '4k', 'gaming']),
            new Product(8, 'Mechanical Keyboard', 4500000, 'RGB mechanical keyboard with blue switches', '/images/keyboard.jpg', false, 'accessories', ['keyboard', 'mechanical', 'rgb', 'gaming']),
            new Product(9, 'Wireless Earbuds', 5500000, 'Premium wireless earbuds with active noise cancellation', '/images/earbuds.jpg', true, 'audio', ['earbuds', 'wireless', 'anc', 'premium']),
            new Product(10, 'Gaming Chair', 8500000, 'Ergonomic gaming chair with lumbar support', '/images/chair.jpg', false, 'furniture', ['gaming', 'chair', 'ergonomic', 'comfort']),
            new Product(11, 'Power Bank 20000mAh', 1200000, 'Fast charging portable power bank with USB-C', '/images/powerbank.jpg', false, 'accessories', ['powerbank', 'charging', 'portable', 'usb-c']),
            new Product(12, 'Webcam 4K', 2800000, '4K webcam with auto-focus for streaming and meetings', '/images/webcam.jpg', false, 'accessories', ['webcam', '4k', 'streaming', 'meetings'])
        ];
    }

    // Get all products
    static getAllProducts() {
        return this.getProducts();
    }

    // Get featured products for homepage
    static getFeaturedProducts() {
        return this.getProducts().filter(product => product.featured);
    }

    // Get product by ID
    static getProductById(id) {
        const products = this.getProducts();
        return products.find(product => product.id === parseInt(id));
    }

    // Get all unique categories
    static getCategories() {
        const products = this.getProducts();
        const categories = [...new Set(products.map(product => product.category))];
        const categoryInfo = {
            'computers': { name: 'Computers & Laptops', icon: 'fas fa-laptop', count: 0 },
            'phones': { name: 'Smartphones', icon: 'fas fa-mobile-alt', count: 0 },
            'audio': { name: 'Audio & Headphones', icon: 'fas fa-headphones', count: 0 },
            'wearables': { name: 'Smart Wearables', icon: 'fas fa-watch', count: 0 },
            'tablets': { name: 'Tablets', icon: 'fas fa-tablet-alt', count: 0 },
            'accessories': { name: 'Accessories', icon: 'fas fa-keyboard', count: 0 },
            'monitors': { name: 'Monitors', icon: 'fas fa-desktop', count: 0 },
            'furniture': { name: 'Gaming Furniture', icon: 'fas fa-chair', count: 0 }
        };

        // Count products in each category
        products.forEach(product => {
            if (categoryInfo[product.category]) {
                categoryInfo[product.category].count++;
            }
        });

        return categories.map(cat => ({
            slug: cat,
            ...categoryInfo[cat]
        })).filter(cat => cat.count > 0);
    }

    // Get products by category
    static getProductsByCategory(category) {
        const products = this.getProducts();
        return products.filter(product => product.category === category);
    }

    // Enhanced search products by name, description, and tags
    static searchProducts(query, category = null) {
        const products = this.getProducts();
        const searchQuery = query.toLowerCase();
        
        let filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchQuery) ||
            product.description.toLowerCase().includes(searchQuery) ||
            product.tags.some(tag => tag.toLowerCase().includes(searchQuery))
        );

        // Filter by category if specified
        if (category && category !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === category);
        }

        return filteredProducts;
    }

    // Get trending/popular products
    static getTrendingProducts(limit = 8) {
        const products = this.getProducts();
        // Sort by a combination of featured status and price (simulating popularity)
        return products
            .sort((a, b) => {
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
                return b.price - a.price; // Higher price items first (premium products)
            })
            .slice(0, limit);
    }

    // Format price for display
    formatPrice() {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(this.price);
    }
}

module.exports = Product;