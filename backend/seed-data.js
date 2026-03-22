const mongoose = require('mongoose');
require('dotenv').config();
const { Category } = require('./models/category');
const { Product } = require('./models/product');

const categories = [
    { name: 'Electronics', icon: 'desktop', color: '#5dade2' },
    { name: 'Fashion', icon: 'tshirt', color: '#ec7063' },
    { name: 'Home & Kitchen', icon: 'home', color: '#58d68d' },
    { name: 'Beauty & Health', icon: 'heart', color: '#af7ac5' },
    { name: 'Sports', icon: 'running', color: '#f4d03f' }
];

async function seedData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'electro-db'
        });
        console.log('Connected to MongoDB');

        // Seed Categories
        const createdCategories = [];
        for (const cat of categories) {
            const existingCat = await Category.findOne({ name: cat.name });
            if (!existingCat) {
                const newCat = new Category(cat);
                const savedCat = await newCat.save();
                createdCategories.push(savedCat);
                console.log(`Created Category: ${cat.name}`);
            } else {
                createdCategories.push(existingCat);
                console.log(`Category already exists: ${cat.name}`);
            }
        }

        // Seed Products
        const products = [
            {
                name: 'iPhone 13 Pro',
                description: 'Latest Apple iPhone with pro camera system.',
                richDescription: 'The iPhone 13 Pro features a stunning Super Retina XDR display with ProMotion for a faster, more responsive feel.',
                image: 'iphone-13.jpg',
                brand: 'Apple',
                price: 999,
                category: createdCategories.find(c => c.name === 'Electronics')._id,
                countInStock: 50,
                rating: 5,
                numReviews: 120,
                isFeatured: true
            },
            {
                name: 'Samsung Galaxy S21',
                description: 'Powerful Android smartphone from Samsung.',
                richDescription: 'Galaxy S21 5G is designed to be as beautiful as it is powerful.',
                image: 'samsung-s21.jpg',
                brand: 'Samsung',
                price: 799,
                category: createdCategories.find(c => c.name === 'Electronics')._id,
                countInStock: 30,
                rating: 4,
                numReviews: 85,
                isFeatured: false
            },
            {
                name: 'Men\'s Cotton T-Shirt',
                description: 'Comfortable 100% cotton t-shirt.',
                richDescription: 'A classic fit t-shirt made from high-quality cotton fabric.',
                image: 'm-tshirt.jpg',
                brand: 'FashionCo',
                price: 25,
                category: createdCategories.find(c => c.name === 'Fashion')._id,
                countInStock: 100,
                rating: 4.5,
                numReviews: 45,
                isFeatured: true
            }
        ];

        for (const prod of products) {
            const existingProd = await Product.findOne({ name: prod.name });
            if (!existingProd) {
                const newProd = new Product(prod);
                await newProd.save();
                console.log(`Created Product: ${prod.name}`);
            } else {
                console.log(`Product already exists: ${prod.name}`);
            }
        }

        console.log('Database seeding completed successfully');
        process.exit();
    } catch (err) {
        console.error('Error during seeding:', err);
        process.exit(1);
    }
}

seedData();
