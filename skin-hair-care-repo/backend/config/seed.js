// config/seed.js - manual seeding:  MONGO_URI=... ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run seed
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { ensureProducts, ensureAdmin } = require('./bootstrap');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/trichocare');
    await ensureProducts();
    await ensureAdmin();
    console.log('Seed complete');
    process.exit(0);
  } catch (err) { console.error('Seed error:', err.message); process.exit(1); }
})();
