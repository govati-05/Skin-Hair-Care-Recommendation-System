// routes/quiz.js
const express = require('express');
const router = express.Router();
const QuizResult = require('../models/QuizResult');
const { protect } = require('../middleware/auth');

// POST /api/quiz/save
router.post('/save', protect, async (req, res) => {
  try {
    const { type, answers, result } = req.body;

    if (!type || !answers || !result) {
      return res.status(400).json({ message: 'type, answers, and result are required' });
    }
    if (!['hair', 'skin'].includes(type)) {
      return res.status(400).json({ message: 'type must be hair or skin' });
    }

    const record = await QuizResult.create({
      userId: req.user._id,
      type,
      answers,
      result,
      score: result.score,
      severity: result.severity
    });

    res.status(201).json({
      message: 'Analysis saved',
      id: record._id,
      record
    });
  } catch (err) {
    console.error('Save quiz error:', err);
    res.status(500).json({ message: 'Failed to save analysis' });
  }
});

// GET /api/quiz/history
router.get('/history', protect, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const type = req.query.type; // optional filter

    const query = { userId: req.user._id };
    if (type && ['hair', 'skin'].includes(type)) query.type = type;

    const history = await QuizResult.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('type score severity result.confidence createdAt result.rootCauses result.keyIssues');

    res.json({ history });
  } catch (err) {
    console.error('Get history error:', err);
    res.status(500).json({ message: 'Failed to fetch history' });
  }
});

// GET /api/quiz/history/:id
router.get('/history/:id', protect, async (req, res) => {
  try {
    const record = await QuizResult.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!record) return res.status(404).json({ message: 'Analysis not found' });

    res.json({ record });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch analysis' });
  }
});

module.exports = router;
