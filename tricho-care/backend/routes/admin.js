// routes/admin.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const QuizResult = require('../models/QuizResult');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// All admin routes require auth + admin role
router.use(protect, adminOnly);

// GET /api/admin/stats
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalQuizzes, hairCount, skinCount, allResults] = await Promise.all([
      User.countDocuments(),
      QuizResult.countDocuments(),
      QuizResult.countDocuments({ type: 'hair' }),
      QuizResult.countDocuments({ type: 'skin' }),
      QuizResult.find().select('result.keyIssues').limit(500)
    ]);

    // Aggregate common issues
    const issueMap = {};
    allResults.forEach(r => {
      (r.result?.keyIssues || []).forEach(issue => {
        const key = issue.substring(0, 40);
        issueMap[key] = (issueMap[key] || 0) + 1;
      });
    });

    res.json({
      users: totalUsers,
      total: totalQuizzes,
      hair: hairCount,
      skin: skinCount,
      issues: issueMap
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

// GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 }).limit(100);
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// GET /api/admin/products
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products' });
  }
});

// POST /api/admin/products
router.post('/products', async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      addedBy: req.user._id
    });
    res.status(201).json({ message: 'Product added', product });
  } catch (err) {
    res.status(400).json({ message: err.message || 'Failed to add product' });
  }
});

// PUT /api/admin/products/:id
router.put('/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product updated', product });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product' });
  }
});

// DELETE /api/admin/products/:id
router.delete('/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ message: 'Product removed' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to remove product' });
  }
});

module.exports = router;
