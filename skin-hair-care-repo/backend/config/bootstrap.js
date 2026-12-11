// config/bootstrap.js - runs on server start (idempotent)
const User = require('../models/User');
const Product = require('../models/Product');

const STARTER_PRODUCTS = [
  { name: 'Neem & Tea Tree Anti-Dandruff Shampoo', category: 'shampoo', type: 'hair', emoji: '🌿',
    ingredients: ['Neem', 'Tea Tree Oil', 'Zinc Pyrithione'],
    reason: 'Helps control flaking and itch from dandruff and oily scalp',
    link: 'https://www.amazon.in/s?k=neem+tea+tree+anti+dandruff+shampoo',
    tags: ['dandruff', 'oily_scalp', 'scalp_acne'] },
  { name: 'Rosemary Scalp & Hair Growth Oil', category: 'oil', type: 'hair', emoji: '🫙',
    ingredients: ['Rosemary', 'Castor Oil', 'Jojoba Oil'],
    reason: 'Scalp massage oil that supports growth in thinning areas',
    link: 'https://www.amazon.in/s?k=rosemary+hair+growth+oil',
    tags: ['hair_loss', 'thinning', 'slow_growth'] },
  { name: 'Ceramide Barrier Repair Moisturizer', category: 'moisturizer', type: 'skin', emoji: '🫧',
    ingredients: ['Ceramides', 'Hyaluronic Acid', 'Panthenol'],
    reason: 'Rebuilds a stressed moisture barrier without fragrance',
    link: 'https://www.amazon.in/s?k=ceramide+barrier+repair+moisturizer',
    tags: ['damaged_barrier', 'dry', 'sensitive'] },
  { name: 'Azelaic Acid 10% Serum', category: 'serum', type: 'skin', emoji: '💧',
    ingredients: ['Azelaic Acid 10%', 'Niacinamide'],
    reason: 'Targets acne marks and redness; generally considered pregnancy-friendly',
    link: 'https://www.amazon.in/s?k=azelaic+acid+10+serum',
    tags: ['acne', 'pigmentation', 'redness'] }
];

async function ensureProducts() {
  for (const p of STARTER_PRODUCTS) {
    await Product.updateOne({ name: p.name }, { $setOnInsert: { ...p, isActive: true } }, { upsert: true });
  }
}

async function ensureAdmin() {
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || '';
  if (!email || !password) {
    console.log('-> ADMIN_EMAIL / ADMIN_PASSWORD not set: no admin account will be created');
    return;
  }
  if (password.length < 8) console.warn('! ADMIN_PASSWORD is short - use at least 8 characters');
  let user = await User.findOne({ email });
  if (!user) {
    await User.create({ name: 'Admin', email, password, isAdmin: true });
    console.log(`OK admin account created: ${email}`);
  } else if (!user.isAdmin) {
    user.isAdmin = true; await user.save();
    console.log(`OK existing user promoted to admin: ${email}`);
  }
}

module.exports = { ensureProducts, ensureAdmin };
