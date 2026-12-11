// server.js - Express API + serves the frontend (one deployable service)
require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { ensureProducts, ensureAdmin } = require('./config/bootstrap');

const authRoutes = require('./routes/auth');
const quizRoutes = require('./routes/quiz');
const userRoutes = require('./routes/user');
const adminRoutes = require('./routes/admin');
const productRoutes = require('./routes/products');

const isProd = process.env.NODE_ENV === 'production';
const PORT = process.env.PORT || 5000;
const app = express();
app.set('trust proxy', 1);                       // behind Render / Railway proxy

app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',') : true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '2mb' }));
if (!isProd) app.use(morgan('dev'));

// Brute-force protection on login / register
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false,
  message: { message: 'Too many attempts. Please try again in a few minutes.' } });

app.get('/api/health', (req, res) => {
  const ok = mongoose.connection.readyState === 1;
  res.json({ status: ok ? 'ok' : 'degraded', time: new Date() });
});
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);
app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found' }));

// Frontend (same origin, so no CORS or URL config needed in production)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: isProd ? 'Internal server error' : err.message });
});

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/trichocare', { serverSelectionTimeoutMS: 8000 });
    console.log('MongoDB connected');
    await ensureProducts();
    await ensureAdmin();
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    if (isProd) process.exit(1);                 // fail loudly in production
    console.log('Dev mode: continuing without a DB - the frontend will use its localStorage fallback.');
  }
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
start();

module.exports = app;
