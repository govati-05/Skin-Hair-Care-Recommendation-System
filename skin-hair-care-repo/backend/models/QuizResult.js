// models/QuizResult.js
const mongoose = require('mongoose');

const quizResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: ['hair', 'skin'],
    required: true
  },
  answers: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  result: {
    score: { type: Number, required: true, min: 0, max: 100 },
    severity: { type: String, enum: ['Mild', 'Moderate', 'Severe'] },
    confidence: String,
    rootCauses: [mongoose.Schema.Types.Mixed],
    keyIssues: [String],
    routine: mongoose.Schema.Types.Mixed,
    products: [mongoose.Schema.Types.Mixed],
    diet: [String],
    precautions: [String],
    nextSteps: [mongoose.Schema.Types.Mixed],
    subScores: mongoose.Schema.Types.Mixed
  },
  score: { type: Number, required: true },
  severity: { type: String, enum: ['Mild', 'Moderate', 'Severe'] }
}, {
  timestamps: true
});

quizResultSchema.set('toJSON', {
  versionKey: false,
  transform: (doc, ret) => { ret.id = String(ret._id); delete ret._id; return ret; }
});

// Index for efficient history queries
quizResultSchema.index({ userId: 1, createdAt: -1 });
quizResultSchema.index({ type: 1 });

module.exports = mongoose.model('QuizResult', quizResultSchema);
