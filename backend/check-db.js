const mongoose = require('mongoose');
require('dotenv').config();
const { Category } = require('./models/category');
const { Product } = require('./models/product');

async function check() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const cats = await Category.countDocuments();
        const prods = await Product.countDocuments();
        console.log(`Categories: ${cats}`);
        console.log(`Products: ${prods}`);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
check();
