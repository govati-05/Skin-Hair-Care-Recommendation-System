# ✨ Tricho-Care
### Personalized Skin & Hair Care Analysis and Product Recommendation System

Tricho-Care is a web-based application designed to provide personalized skin and hair care insights through intelligent questionnaires, analysis logic, and product recommendations.

The platform analyzes user-provided information about skin, hair, scalp, lifestyle, and related factors to generate personalized care routines and recommendations.

---

## 🌸 Key Features

- **Hair Analysis:** Understand hair type, scalp condition, porosity, density, and common hair concerns.
- **Skin Analysis:** Explore skin type, acne concerns, sensitivity, pigmentation, and moisture barrier health.
- **Personalized Reports:** Get health scores, identified concerns, possible contributing factors, and suggested next steps.
- **Smart Recommendations:** Receive personalized morning, night, and weekly care routines.
- **Product Recommendations:** Explore products based on ingredients and individual concerns.
- **User Authentication:** Registration and login functionality.
- **User Dashboard:** Track previous analyses and health score history.
- **Admin Dashboard:** Manage products and view platform statistics.
- **Responsive Design:** Accessible across desktop and mobile devices.
- **Local Storage Support:** Frontend fallback when the backend is unavailable.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Security | Helmet, CORS, Express Rate Limit |
| Charts | Chart.js |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | MongoDB Atlas |

## 📂 Project Structure

```text
Skin-Hair-Care-Recommendation-System/
└── skin-hair-care-repo/
    ├── frontend/
    │   ├── index.html
    │   ├── css/
    │   │   └── main.css
    │   └── js/
    │       ├── questions.js
    │       ├── logic.js
    │       ├── api.js
    │       └── ui.js
    │
    ├── backend/
    │   ├── server.js
    │   ├── package.json
    │   ├── config/
    │   ├── middleware/
    │   ├── models/
    │   └── routes/
    │
    ├── DEPLOY.md
    ├── README.md
    └── render.yaml
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 18 or later
- MongoDB or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/govati-05/Skin-Hair-Care-Recommendation-System.git
```

Navigate to the project directory:

```bash
cd Skin-Hair-Care-Recommendation-System/skin-hair-care-repo
```

### 2. Run the Frontend

Open `frontend/index.html` in your browser.

Alternatively:

```bash
npx serve frontend
```

### 3. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file with your configuration:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Never upload your actual credentials or `.env` file to GitHub.

### 4. Start the Backend

```bash
npm run dev
```

The backend runs locally on:

`http://localhost:5000`

## 🚀 Deployment

The project uses a separate frontend and backend deployment architecture.

**Frontend – Vercel**

- Framework Preset: Other
- Root Directory: `skin-hair-care-repo/frontend`
- Build Command: Empty
- Output Directory: `.`

**Backend – Render**

The backend can be deployed using the included `render.yaml` configuration.

**Database – MongoDB Atlas**

Configure your MongoDB connection through the `MONGO_URI` environment variable.

For detailed deployment instructions, refer to [DEPLOY.md](skin-hair-care-repo/DEPLOY.md).

## 🔍 Main Modules

| Module | Description |
|---|---|
| Hair Analysis | Hair and scalp questionnaire |
| Skin Analysis | Skin profiling and concern identification |
| Recommendation Engine | Personalized care suggestions |
| Product Database | Product and ingredient information |
| User Dashboard | Analysis history and progress |
| Admin Panel | Product and user management |

## 🔮 Future Enhancements

- AI-assisted recommendation improvements.
- More extensive product database.
- Enhanced progress tracking.
- Multilingual support.
- Improved accessibility.
- Additional testing and recommendation validation.

## ⚠️ Disclaimer

Tricho-Care is an educational and informational project. Its questionnaire-based results are not medical diagnoses and should not replace consultation with qualified healthcare professionals.

## 👩‍💻 Author

**Govati Duggempudi**

GitHub: [@govati-05](https://github.com/govati-05)

---

⭐ If you find this project interesting, consider giving this repository a star!

**Tricho-Care – Making Personalized Skin & Hair Care More Accessible.**
