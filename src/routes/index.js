const express = require('express');
const router = express.Router();
const Product = require('../models/product');

// Homepage route
router.get('/', async (req, res, next) => {
    try {
        // Get featured products and categories for homepage
        const featuredProducts = Product.getFeaturedProducts();
        const categories = Product.getCategories();
        const trendingProducts = Product.getTrendingProducts(6);
        
        res.render('index', {
            title: 'SalesWeb - Premium Electronics Store',
            products: featuredProducts,
            categories: categories,
            trendingProducts: trendingProducts,
            message: 'Discover premium electronics at unbeatable prices'
        });
    } catch (error) {
        next(error);
    }
});

// About page route
router.get('/about', (req, res, next) => {
    try {
        res.render('about', {
            title: 'About Us',
            message: 'Learn more about our company and mission'
        });
    } catch (error) {
        next(error);
    }
});

// Products page route with search and category filtering
router.get('/products', async (req, res, next) => {
    try {
        const { search, category } = req.query;
        let products;
        let pageTitle = 'Our Products';
        let pageMessage = 'Browse our complete product catalog';

        if (search) {
            products = Product.searchProducts(search, category);
            pageTitle = `Search Results for "${search}"`;
            pageMessage = `Found ${products.length} products matching your search`;
        } else if (category && category !== 'all') {
            products = Product.getProductsByCategory(category);
            const categoryInfo = Product.getCategories().find(cat => cat.slug === category);
            pageTitle = categoryInfo ? categoryInfo.name : 'Products';
            pageMessage = `Browse our ${pageTitle.toLowerCase()} collection`;
        } else {
            products = Product.getAllProducts();
        }

        const categories = Product.getCategories();
        
        res.render('products', {
            title: pageTitle,
            products: products,
            categories: categories,
            currentCategory: category || 'all',
            searchQuery: search || '',
            message: pageMessage
        });
    } catch (error) {
        next(error);
    }
});

// Category page route
router.get('/category/:categorySlug', async (req, res, next) => {
    try {
        const { categorySlug } = req.params;
        const products = Product.getProductsByCategory(categorySlug);
        const categories = Product.getCategories();
        const categoryInfo = categories.find(cat => cat.slug === categorySlug);
        
        if (!categoryInfo) {
            const error = new Error('Category not found');
            error.status = 404;
            return next(error);
        }

        res.render('products', {
            title: categoryInfo.name,
            products: products,
            categories: categories,
            currentCategory: categorySlug,
            searchQuery: '',
            message: `Browse our ${categoryInfo.name.toLowerCase()} collection`
        });
    } catch (error) {
        next(error);
    }
});

// Search API endpoint for AJAX requests
router.get('/api/search', async (req, res, next) => {
    try {
        const { q, category } = req.query;
        if (!q) {
            return res.json({ products: [], message: 'Please provide a search query' });
        }

        const products = Product.searchProducts(q, category);
        res.json({
            products: products,
            count: products.length,
            message: `Found ${products.length} products`
        });
    } catch (error) {
        next(error);
    }
});

// Contact page route
router.get('/contact', (req, res, next) => {
    try {
        res.render('contact', {
            title: 'Contact Us',
            message: 'Get in touch with our team'
        });
    } catch (error) {
        next(error);
    }
});

// Contact form submission
router.post('/contact', (req, res, next) => {
    try {
        const { name, email, message } = req.body;
        
        // Here you would typically save to database or send email
        console.log('Contact form submission:', { name, email, message });
        
        res.render('contact', {
            title: 'Contact Us',
            message: 'Thank you for your message! We will get back to you soon.',
            success: true
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;