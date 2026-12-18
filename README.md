# 🏍️ Bike Shop — Fullstack MERN E-commerce Platform

A professional, feature-rich E-commerce application specialized for **Motorcycles** and **Riding Gear**. Built with the **MERN Stack** (MongoDB, Express, React, Node.js), it covers the complete shopping flow from product discovery to PayPal checkout, plus a dedicated admin dashboard.

---

## 🌐 Live Demo

👉 **Live Website:** [https://bike-ecomerse-shop.vercel.app](https://bike-ecomerse-shop.vercel.app)

> Frontend is deployed on **Vercel** and the Backend API is deployed on **Render** with **MongoDB Atlas**.

---

## 📸 Project Showcase

### 🏠 Storefront & Shopping View
A modern, responsive user interface designed for a seamless shopping experience.
- **Dynamic Home Page:** Hero slider and shop-by-category / shop-by-brand sections.
- **Smart Catalog:** Filter products by category (Super Bike, Naked Bike, Adventure, Helmet & Balaclava, Riding Gears) and brand (Yamaha, Kawasaki, Honda, Ducati, BMW, AGV, LS2, Alpinestars, Dainese).
- **Sorting & Search:** Sort by price/title and keyword search across products.
- **Product Details:** Stock availability, sale price, ratings and customer reviews.

### 👨‍💼 Professional Admin Dashboard
A dedicated management suite for store owners to control the entire ecosystem.
- **Inventory Management:** Full CRUD operations for products with Cloudinary image upload.
- **Order Control:** View order details and update order status (Pending, Confirmed, In Shipping, Rejected).
- **Feature Images:** Manage homepage feature images.

---

## ✨ Key Features

### 🛒 Customer-Facing Features
- **User Authentication:** Secure Login / Registration using JWT + HTTP-only cookies.
- **Shopping Cart:** Real-time cart updates and quantity management.
- **Address Management:** Add, edit and delete multiple shipping addresses.
- **Checkout & Payment:** Secure checkout integrated with **PayPal (Sandbox)**.
- **Order History:** Track orders and view detailed order information.
- **Search Functionality:** Keyword-based product search.

### 🛠️ Administrative Features
- **Product Upload:** Drag-and-drop image upload powered by **Cloudinary**.
- **Order Tracking:** Monitor and update the lifecycle of every customer order.
- **Protected Routes:** Role-based access so only admins can access the dashboard.

---

## 🧰 Technical Stack

| Area | Technology |
| :--- | :--- |
| **Frontend** | React.js (Vite), Redux Toolkit, Tailwind CSS, Shadcn UI |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas (Mongoose) |
| **Authentication** | JSON Web Tokens (JWT) & BcryptJS |
| **File Storage** | Cloudinary |
| **Payments** | PayPal REST SDK (Sandbox) |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## 📁 Project Structure

```text
Bike-Ecomerse-Shop/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # admin-view, shopping-view, auth, ui
│   │   ├── pages/          # auth, shopping-view, admin-view
│   │   ├── store/          # Redux Toolkit slices
│   │   └── config/         # form controls, categories, brands, menu
│   ├── vercel.json         # SPA rewrites for Vercel
│   └── .env.example
├── server/                 # Node + Express backend
│   ├── controllers/        # auth, admin, shop, common
│   ├── models/             # User, Product, Cart, Address, Orders, Review, Feature
│   ├── routes/             # REST API routes
│   ├── helpers/            # cloudinary.js, paypal.js
│   ├── Dockerfile
│   └── .env.example
└── README.md
```

---

## ⚙️ Installation & Local Setup

### 1. Clone the Repository
```bash
git clone https://github.com/KyawZayYa-c/Bike-Ecomerse-Shop.git
cd Bike-Ecomerse-Shop
```

### 2. Setup Backend
```bash
cd server
npm install
cp .env.example .env   # fill in your values
npm run dev            # runs on http://localhost:5000
```

**`server/.env` required values:**
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_long_random_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_client_secret
```

### 3. Setup Frontend
```bash
cd ../client
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev            # runs on http://localhost:5173
```

### 4. Build for Production
```bash
cd client
npm run build
```

---

## 🐳 Docker (Backend)

The backend includes a `Dockerfile`:

```bash
cd server
docker build -t bike-shop-server .
docker run -p 8080:8080 --env-file .env bike-shop-server
```

---

## 🚀 Deployment (Render + Vercel)

### Backend on Render
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables (see `server/.env.example`):
  - `MONGO_URI` — MongoDB Atlas connection string
  - `CLIENT_URL` — deployed frontend URL, e.g. `https://bike-ecomerse-shop.vercel.app`
  - `NODE_ENV=production`
  - `JWT_SECRET` — long random string
  - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
  - `PAYPAL_MODE`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`
- Do **not** hardcode `PORT` on Render — Render provides it automatically.

### Frontend on Vercel
- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`

`client/vercel.json` already includes the SPA rewrite so page refresh works on every route.

---

## 🔗 Live Demo

**https://bike-ecomerse-shop.vercel.app**

---

## 📄 License

This project is for educational and portfolio purposes.
