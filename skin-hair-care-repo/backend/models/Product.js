// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: ['shampoo', 'conditioner', 'serum', 'oil', 'mask', 'moisturizer', 'cleanser', 'toner', 'sunscreen', 'supplement', 'other'],
    required: true
  },
  type: { type: String, enum: ['hair', 'skin', 'both'], default: 'hair' },
  emoji: { type: String, default: '📦' },
  ingredients: [String],
  reason: { type: String, required: true },
  link: { type: String, required: true },
  image: String,
  tags: [String],
  unsafe_for: [String],
  isActive: { type: Boolean, default: true },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

productSchema.set('toJSON', {
  versionKey: false,
  transform: (doc, ret) => { ret.id = String(ret._id); delete ret._id; return ret; }
});

module.exports = mongoose.model('Product', productSchema);
