require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const authRouter = require('./routes/auth/auth-routes');
const adminProductsRouter = require('./routes/admin/products-routes');
const adminOrderRouter = require('./routes/admin/order-routes');
const shopProductsRouter = require('./routes/shop/products-routes');
const shopCartRouter = require('./routes/shop/cart-routes');
const shopAddressRouter = require('./routes/shop/address-routes');
const shopOrderRouter = require('./routes/shop/order-routes');
const shopSearchRouter = require('./routes/shop/search-routes');
const shopReviewRouter = require('./routes/shop/review-routes');
const commonFeaturesRouter = require('./routes/common/feature-routes');

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDb'))
    .catch(err => console.log('MongoDB connection error:', err));

const allowedOrigins = [
    "http://localhost:5173",
    ...(process.env.CLIENT_URL || "")
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean),
];

const app = express();
const PORT = process.env.PORT || 8080;

app.set("trust proxy", 1);

app.use(cors({
    origin: function (origin, callback) {
        // Allow server-to-server / curl requests (no Origin header)
        if (!origin) return callback(null, true);
        if (
            allowedOrigins.includes(origin) ||
            /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)
        ) {
            return callback(null, true);
        }
        return callback(null, false);
    },
    methods : ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders : [
        "Content-type",
        "Authorization",
        "Cache-Control",
        "Expires",
        "Pragma"
    ],
    credentials : true
}));

app.use(cookieParser());
app.use(express.json());

// API Routes များ
app.use("/auth", authRouter);
app.use("/admin/products", adminProductsRouter);
app.use('/admin/orders', adminOrderRouter);
app.use("/shop/products", shopProductsRouter);
app.use("/shop/cart", shopCartRouter);
app.use("/shop/address", shopAddressRouter);
app.use("/shop/order", shopOrderRouter);
app.use('/shop/search', shopSearchRouter);
app.use('/shop/reviews', shopReviewRouter);
app.use('/common/feature', commonFeaturesRouter);

app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/orders", adminOrderRouter);
app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use('/api/shop/search', shopSearchRouter);
app.use('/api/shop/reviews', shopReviewRouter);

app.use('/api/common/feature', commonFeaturesRouter);

app.listen(PORT , () => console.log("Server is running on port "+ PORT));
//MONGO_URI=mongodb://127.0.0.1:27017/bike-shop
