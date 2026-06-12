// config/seed.js — Run: node config/seed.js
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/trichocare';

const seedProducts = [
  {
    name: 'Minimalist 2% Salicylic Acid Shampoo',
    category: 'shampoo', type: 'hair', emoji: '🧴',
    ingredients: ['Salicylic Acid 2%', 'Zinc PCA', 'Niacinamide'],
    reason: 'Unclogs scalp follicles, reduces dandruff and sebum buildup',
    link: 'https://www.amazon.in/s?k=minimalist+salicylic+acid+shampoo',
    tags: ['dandruff', 'oily_scalp', 'scalp_acne'], isActive: true
  },
  {
    name: "The Ordinary Multi-Peptide Hair Serum",
    category: 'serum', type: 'hair', emoji: '💧',
    ingredients: ['Redensyl', 'Capixyl', 'Procyanidin B2', 'Biotin'],
    reason: 'Targets hair loss at multiple pathways, clinically proven actives',
    link: 'https://www.amazon.in/s?k=the+ordinary+multi+peptide+hair+serum',
    tags: ['hair_loss', 'thinning'], isActive: true
  },
  {
    name: 'Minimalist 10% Niacinamide Serum',
    category: 'serum', type: 'skin', emoji: '💧',
    ingredients: ['Niacinamide 10%', 'Zinc PCA 1%'],
    reason: 'Controls oil, minimizes pores, fades dark spots',
    link: 'https://www.amazon.in/s?k=minimalist+niacinamide+serum',
    tags: ['acne', 'oily', 'pores', 'pigmentation'], isActive: true
  },
  {
    name: 'Dot & Key Waterlight Gel SPF 50',
    category: 'sunscreen', type: 'skin', emoji: '☀️',
    ingredients: ['SPF 50+', 'PA++++', 'Niacinamide'],
    reason: 'Broad spectrum UV protection, non-comedogenic gel texture',
    link: 'https://www.amazon.in/s?k=dot+key+waterlight+spf50',
    tags: ['all_types', 'oily', 'acne'], isActive: true
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@trichocare.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@trichocare.com',
        password: 'admin123456',
        isAdmin: true
      });
      console.log('✓ Admin user created: admin@trichocare.com / admin123456');
    } else {
      console.log('→ Admin already exists');
    }

    // Seed products
    await Product.deleteMany({});
    await Product.insertMany(seedProducts);
    console.log(`✓ Seeded ${seedProducts.length} products`);

    console.log('\n🌱 Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
