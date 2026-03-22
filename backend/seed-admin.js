const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const { User } = require('./models/user');

async function seedAdmin() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const adminExist = await User.findOne({ email: 'admin@electro.com' });
        if (adminExist) {
            console.log('Admin user already exists');
            process.exit();
        }

        const admin = new User({
            name: 'Admin User',
            email: 'admin@electro.com',
            passwordHash: bcrypt.hashSync('admin123', 10),
            phone: '1234567890',
            isAdmin: true,
            street: 'Admin St',
            city: 'Admin City',
            zip: '12345',
            country: 'Admin Country'
        });

        await admin.save();
        console.log('Admin user created successfully');
        console.log('Email: admin@electro.com');
        console.log('Password: admin123');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedAdmin();
