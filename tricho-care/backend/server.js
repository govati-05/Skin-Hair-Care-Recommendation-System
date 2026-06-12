// ====== TRICHO CARE – BACKEND SERVER ======
// server.js — Express + MongoDB REST API

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const quizRoutes = require('./routes/quiz');
const userRoutes = require('./routes/user');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

// ── Routes ──
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date() }));
app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);

// ── 404 Handler ──
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// ── Error Handler ──
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

// ── Database Connection ──
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/trichocare', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✓ MongoDB connected');
  app.listen(PORT, () => console.log(`✓ Server running on http://localhost:${PORT}`));
})
.catch(err => {
  console.error('✗ MongoDB connection failed:', err.message);
  console.log('→ The app will still run. Use the frontend localStorage fallback.');
  app.listen(PORT, () => console.log(`✓ Server running (no DB) on http://localhost:${PORT}`));
});

module.exports = app;
