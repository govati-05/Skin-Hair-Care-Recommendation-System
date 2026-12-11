// routes/quiz.js
const express = require('express');
const router = express.Router();
const QuizResult = require('../models/QuizResult');
const { protect } = require('../middleware/auth');

// POST /api/quiz/save
router.post('/save', protect, async (req, res) => {
  try {
    const { type, answers, result } = req.body;
    if (!['hair', 'skin'].includes(type)) return res.status(400).json({ message: 'type must be hair or skin' });
    if (!answers || typeof answers !== 'object' || !result || typeof result !== 'object'
        || typeof result.score !== 'number') {
      return res.status(400).json({ message: 'answers and a result with a numeric score are required' });
    }
    const score = Math.max(0, Math.min(100, Math.round(result.score)));
    const record = await QuizResult.create({
      userId: req.user._id, type, answers, result: { ...result, score }, score, severity: result.severity
    });
    res.status(201).json({ message: 'Analysis saved', id: record.id, record });
  } catch (err) {
    console.error('Save quiz error:', err);
    res.status(500).json({ message: 'Failed to save analysis' });
  }
});

// GET /api/quiz/history  (full records, newest first)
router.get('/history', protect, async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 50, 100);
    const query = { userId: req.user._id };
    if (['hair', 'skin'].includes(req.query.type)) query.type = req.query.type;
    const history = await QuizResult.find(query).sort({ createdAt: -1 }).limit(limit);
    res.json({ history });
  } catch (err) {
    console.error('Get history error:', err);
    res.status(500).json({ message: 'Failed to fetch history' });
  }
});

// GET /api/quiz/history/:id
router.get('/history/:id', protect, async (req, res) => {
  try {
    const record = await QuizResult.findOne({ _id: req.params.id, userId: req.user._id });
    if (!record) return res.status(404).json({ message: 'Analysis not found' });
    res.json({ record });
  } catch (err) {
    res.status(404).json({ message: 'Analysis not found' });
  }
});

module.exports = router;
