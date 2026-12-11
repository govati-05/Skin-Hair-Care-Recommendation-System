# Web-Based Skin and Hair Care Product Recommendation System

A full-stack web application for personalized hair and skin health analysis using a dynamic questionnaire engine, smart recommendation logic, and clinical-grade analysis.

---

## 🗂 Project Structure

```
tricho-care/
├── frontend/
│   ├── index.html          ← Main app (single-page)
│   ├── css/
│   │   └── main.css        ← Full design system
│   └── js/
│       ├── questions.js    ← Dynamic question engine (50+ questions)
│       ├── logic.js        ← Smart result engine + product DB
│       ├── api.js          ← Backend API calls + localStorage fallback
│       └── ui.js           ← UI controller (quiz, results, dashboard, admin)
│
└── backend/
    ├── server.js           ← Express + MongoDB entry point
    ├── .env.example        ← Environment variable template
    ├── package.json
    ├── middleware/
    │   └── auth.js         ← JWT protect + adminOnly middleware
    ├── models/
    │   ├── User.js         ← User schema with bcrypt
    │   ├── QuizResult.js   ← Quiz result schema
    │   └── Product.js      ← Product schema
    ├── routes/
    │   ├── auth.js         ← /api/auth/register, /login
    │   ├── quiz.js         ← /api/quiz/save, /history
    │   ├── user.js         ← /api/user/profile
    │   └── admin.js        ← /api/admin/*
    └── config/
        └── seed.js         ← Database seed script
```

---

## 🚀 Quick Start (Frontend Only – No Backend Needed)

The app works **fully offline** using localStorage as a database fallback.

1. Open `frontend/index.html` directly in your browser
2. That's it! No server needed.

The app auto-detects backend availability and falls back gracefully.

---

## ⚙️ Full Stack Setup

### Prerequisites
- Node.js v16+
- MongoDB (local or MongoDB Atlas)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Seed database (creates admin + sample products)
npm run seed

# Start server
npm run dev        # development (with nodemon)
npm start          # production
```

Server runs at: `http://localhost:5000`

### Frontend Setup

```bash
# Option 1: Open directly
open frontend/index.html

# Option 2: Serve with a simple HTTP server
npx serve frontend
# or
python3 -m http.server 3000 --directory frontend
```

### Update API Base URL

In `frontend/js/api.js`, update the `API_BASE` constant:
```javascript
const API_BASE = 'http://localhost:5000/api'; // or your production URL
```

---

## 🔐 Admin Account

Signing up never creates an admin. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the backend environment;
that account is created (or promoted) automatically on server start. See **DEPLOY.md** for going live.

---

## 📡 API Reference

### Auth
| Method | Endpoint | Body |
|--------|----------|------|
| POST | `/api/auth/register` | `{ name, email, password }` |
| POST | `/api/auth/login` | `{ email, password }` |

### Quiz
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/quiz/save` | ✓ | Save analysis result |
| GET | `/api/quiz/history` | ✓ | Get user's history |
| GET | `/api/quiz/history/:id` | ✓ | Get specific result |

### User
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/user/profile` | ✓ | Get profile |
| PUT | `/api/user/profile` | ✓ | Update profile |

### Admin
| Method | Endpoint | Admin | Description |
|--------|----------|-------|-------------|
| GET | `/api/admin/stats` | ✓ | Platform statistics |
| GET | `/api/admin/users` | ✓ | All users |
| GET | `/api/admin/products` | ✓ | All products |
| POST | `/api/admin/products` | ✓ | Add product |
| PUT | `/api/admin/products/:id` | ✓ | Update product |
| DELETE | `/api/admin/products/:id` | ✓ | Remove product |

---

## 🧠 Analysis Engine

### Hair Analysis Parameters
- Hair type, porosity, density, elasticity
- Scalp type, oil timing, dandruff classification
- Hair loss pattern (root vs breakage, location)
- Hormonal conditions: PCOS, thyroid, postpartum
- Nutritional: iron deficiency, protein intake
- Environmental: hard water, chemical damage
- Lifestyle: stress level, sleep, diet quality

### Skin Analysis Parameters
- Skin type, texture, moisture barrier health
- Acne classification (hormonal, cystic, fungal)
- Pigmentation type (melasma, PIH, solar)
- Sensitivity triggers and product reactions
- Sun protection habits
- Hormonal conditions with pregnancy safety
- Diet triggers (dairy, sugar, fried foods)

### Scoring System
- Base score: 100
- Deductions for detected issues (weighted by severity)
- Bonuses for positive habits
- Sub-scores for 4 specific dimensions
- Confidence % based on questions answered

---

## 🎨 Design System

- **Typography:** Cormorant Garamond (display) + DM Sans (body)
- **Colors:** Warm neutrals with earthy terracotta accent
- **Theme:** Luxe wellness / premium dermatology aesthetic
- **Responsive:** Mobile-first, works on all screen sizes
- **No frameworks:** Pure HTML + CSS + Vanilla JS

---

## 📊 Features

- ✅ Dynamic question engine (conditional logic, 50+ questions)
- ✅ Multi-select with "None of the above" exclusion logic
- ✅ Hormonal analysis (PCOS, thyroid, pregnancy, postpartum)
- ✅ Smart result engine with root cause detection
- ✅ Personalized routine (morning/night/weekly)
- ✅ Product cards with Buy Now links
- ✅ User dashboard with score history
- ✅ Line chart for progress tracking (Chart.js)
- ✅ Admin panel with stats, user management, products
- ✅ JWT authentication
- ✅ localStorage fallback (no backend required)
- ✅ Mobile responsive
- ✅ Pregnancy-safe product filtering

---

## 🔧 Extending the App

### Add Questions
In `frontend/js/questions.js`, add to `HAIR_QUESTIONS` or `SKIN_QUESTIONS`:
```javascript
{
  id: 'my_question',
  section: 3,
  type: 'single', // single | multi | scale | text
  question: 'Your question here?',
  subtext: 'Helper text',
  options: [{ value: 'val', label: 'Label' }],
  conditions: (answers) => answers.some_question === 'some_value'
}
```

### Add Products
In `frontend/js/logic.js`, add to `PRODUCTS_DB.hair` or `PRODUCTS_DB.skin`:
```javascript
{
  id: 'unique_id', name: 'Product Name',
  category: 'serum', emoji: '💧',
  ingredients: ['Ingredient 1', 'Ingredient 2'],
  reason: 'Why this is recommended',
  link: 'https://buy-link.com',
  tags: ['hair_loss', 'thinning']
}
```

Or use the Admin Panel to add products dynamically.

---

## 🚀 Deployment

See **DEPLOY.md** for a step-by-step guide (GitHub + MongoDB Atlas + Render, or static-only on Netlify).

<details><summary>Older notes</summary>

### Frontend (Netlify / Vercel)
```bash
# Just deploy the frontend/ folder
# Update API_BASE in api.js to your backend URL
```

### Backend (Railway / Render / Heroku)
```bash
# Push backend/ folder
# Set environment variables:
# MONGO_URI=mongodb+srv://...
# JWT_SECRET=your-secret-key
# PORT=5000
```

---

Built with care for the this internship project.

</details>
