# ⚡ ELECTRO - Premium Electronics E-Commerce

## 🔑 Admin Credentials
- **Email:** admin@electro.com
- **Password:** Admin@123

---

## 📁 Project Structure
```
electro/
├── backend/           ← Node.js + Express + MongoDB
│   ├── models/        ← Mongoose schemas
│   ├── routes/        ← API endpoints
│   ├── middleware/    ← Auth & Admin guards
│   ├── uploads/       ← Uploaded files (auto-created)
│   ├── server.js      ← Main entry
│   ├── .env           ← Config (edit PayPal keys here)
│   └── package.json
├── frontend/
│   └── index.html     ← Complete Angular-like SPA
└── images/
    └── products/      ← 📸 SAVE YOUR PRODUCT IMAGES HERE
```

---

## 🚀 Setup Instructions

### Step 1: Install MongoDB
- Download: https://www.mongodb.com/try/download/community
- Start MongoDB service (it runs on port 27017 by default)

### Step 2: Setup Backend
```bash
cd electro/backend
npm install
npm run dev
```
Backend runs on: http://localhost:5000
Admin is auto-created on first run.

### Step 3: Open Frontend
Open `electro/frontend/index.html` in your browser.
> That's it! The frontend connects to the backend automatically.

---

## 💳 PayPal Setup (for real payments)
1. Go to https://developer.paypal.com
2. Create a new Sandbox App
3. Copy your **Client ID** and **Secret**
4. Edit `backend/.env`:
   ```
   PAYPAL_CLIENT_ID=YOUR_REAL_CLIENT_ID_HERE
   PAYPAL_CLIENT_SECRET=YOUR_REAL_SECRET_HERE
   PAYPAL_MODE=sandbox
   ```
5. Restart the backend: `npm run dev`

> **Note:** Until you add your PayPal keys, a "Simulate PayPal (Demo)" button is shown for testing orders.

---

## 🖼️ Adding Product Images
1. Download your product images
2. Save them in: `electro/images/products/`
3. When adding a product in Admin Panel, use path:
   - `/images/products/your-image.jpg`
   - OR any public image URL like: `https://images.unsplash.com/...`

---

## 🛠️ Admin Panel Guide

### Accessing Admin Panel
1. Open the frontend
2. Click **Login**
3. Enter: `admin@electro.com` / `Admin@123`
4. Click **Admin** button in the navbar

### Adding a Category
1. Admin Panel → **Categories** → **Add Category**
2. Fill: Name, Description, Image URL
3. Click **Save** ✅

### Adding a Product
1. Admin Panel → **Products** → **Add Product**
2. Fill: Name, Category, Brand, Price, Stock, Image URL, Description
3. Check **Featured** to show on homepage featured section
4. Click **Save** ✅

### Managing Orders
- Admin Panel → **Orders**
- View all orders with payment status
- Update order status (Placed → Confirmed → Shipped → Delivered)

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Login |
| POST | /api/auth/register | Register |
| GET | /api/categories | Get all categories |
| POST | /api/categories | Add category (admin) |
| GET | /api/products | Get all products |
| POST | /api/products | Add product (admin) |
| GET | /api/orders | Get all orders (admin) |
| POST | /api/orders | Place order |
| GET | /api/paypal/config | Get PayPal client ID |

---

## ✅ Features
- 🛒 Full shopping cart (localStorage)
- 🔐 JWT Authentication
- 👤 Admin Panel with dashboard
- 📦 Category & Product management
- 💳 PayPal payment integration
- 💵 Cash on Delivery (COD)
- 🖼️ Image URL support (local & remote)
- 📱 Responsive design
- 🔍 Search & filter products
- 📊 Order management
- 🗄️ MongoDB database

---

## 🛑 Troubleshooting

**"Backend not connected" error:**
- Make sure MongoDB is running
- Make sure backend is started: `cd backend && npm run dev`
- Check that port 5000 is free

**Images not showing:**
- Use full URL: `https://...` or server path: `/images/products/file.jpg`
- Make sure backend is running (serves `/images` folder)

**PayPal not working:**
- Add your PayPal sandbox credentials to `.env`
- Use "Simulate PayPal" for testing without real credentials
