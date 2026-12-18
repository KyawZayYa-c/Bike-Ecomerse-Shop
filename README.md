# 🏍️ Bike Shop - Fullstack MERN E-commerce Platform

A professional, feature-rich E-commerce application specialized for Motorcycles and Riding Gear. Built using the **MERN Stack** (MongoDB, Express, React, Node.js), this project demonstrates a complete shopping flow from product discovery to secure payment integration.

---

## 📸 Project Showcases

### 🏠 Storefront & Shopping View
A modern, responsive user interface designed for a seamless shopping experience.
- **Dynamic Home Page:** Features hero sliders and categorized product sections.
- **Smart Catalog:** Includes advanced filtering by Category (Super Bike, Naked Bike, Helmets) and Brands (Yamaha, Kawasaki, etc.).
- **Product Details:** Real-time availability status and detailed specifications.

### 👨‍💼 Professional Admin Dashboard
A dedicated management suite for store owners to control the entire ecosystem.
- **Inventory Management:** Full CRUD operations for products with Cloudinary image integration.
- **Order Control:** Manage customer orders with status updates (Pending, Confirmed, Rejected).
- **Dashboard Analytics:** Overview of sales and product performance.

---

## ✨ Key Features

### 🛒 Customer-Facing Features
* **User Authentication:** Secure Login and Registration system using JWT.
* **Shopping Cart:** Real-time cart updates, quantity management, and persistent storage.
* **Address Management:** Capability for users to save and manage multiple shipping addresses.
* **Payment Integration:** Secure checkout process integrated with **PayPal API**.
* **Search Functionality:** Keyword-based search to find specific gear or bikes quickly.

### 🛠️ Administrative Features
* **Product Upload:** Drag-and-drop image upload system powered by Cloudinary.
* **Order Tracking:** Monitor and update the lifecycle of every customer order.
* **Admin Security:** Protected routes ensuring only authorized users access the dashboard.

---

## 🚀 Technical Stack

| Area | Technology |
| :--- | :--- |
| **Frontend** | React.js (Vite), Redux Toolkit, Tailwind CSS, Shadcn UI |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **Authentication** | JSON Web Tokens (JWT) & BcryptJS |
| **File Storage** | Cloudinary (Image Hosting) |
| **Payments** | PayPal Developer SDK |

---

## ⚙️ Installation & Local Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/KyawZayYa-c/Bike-Ecomerse-Shop-.git
   ```

---

## 🚀 Deployment (Render + Vercel)

### Backend on Render
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables (see `server/.env.example`):
  - `MONGO_URI` — MongoDB Atlas connection string
  - `CLIENT_URL` — your Vercel URL, e.g. `https://your-app.vercel.app`
  - `NODE_ENV=production`
  - `JWT_SECRET` — any long random string
  - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
  - `PAYPAL_MODE`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`

### Frontend on Vercel
- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`

`client/vercel.json` already includes the SPA rewrite so page refresh works on every route.