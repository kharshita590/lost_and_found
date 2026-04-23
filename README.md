# 🔍 Lost & Found Item Management System
> MERN Stack | AI308B — MSE-2 Project

A full-stack web application for managing lost and found items on a college campus. Built with **MongoDB, Express, React (JSX), and Node.js**.

---

## 📁 Project Structure

```
lost-found-app/
├── backend/                   # Node.js + Express API
│   ├── models/
│   │   ├── User.js            # User schema (name, email, hashed password)
│   │   └── Item.js            # Item schema (name, type, location, date…)
│   ├── routes/
│   │   ├── auth.js            # POST /api/register, POST /api/login, GET /api/dashboard
│   │   └── items.js           # Full CRUD + search for items
│   ├── middleware/
│   │   └── auth.js            # JWT protect middleware
│   ├── server.js              # Express entry point
│   ├── .env.example           # Environment variable template
│   └── package.json
│
├── frontend/                  # React + Vite
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.jsx   # Registration form
│   │   │   ├── Login.jsx      # Login form
│   │   │   └── Dashboard.jsx  # Main dashboard (add/view/search/edit/delete)
│   │   ├── utils/
│   │   │   └── api.js         # Axios instance with JWT interceptor
│   │   ├── App.jsx            # React Router + ProtectedRoute
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Custom styles
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
├── render.yaml                # Render deployment config
├── .gitignore
└── README.md
```

---

## ⚙️ API Endpoints

### Auth Routes
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/register` | Register new user | ❌ |
| POST | `/api/login` | Login & get JWT | ❌ |
| GET | `/api/dashboard` | Protected dashboard info | ✅ |

### Item Routes
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/items` | Add new item | ✅ |
| GET | `/api/items` | Get all items | ✅ |
| GET | `/api/items/:id` | Get item by ID | ✅ |
| PUT | `/api/items/:id` | Update item (owner only) | ✅ |
| DELETE | `/api/items/:id` | Delete item (owner only) | ✅ |
| GET | `/api/items/search?name=xyz&type=Lost` | Search items | ✅ |

---

## 🚀 Running Locally

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier)

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/lost-found-app.git
cd lost-found-app
```

### 2. Setup Backend
```bash
cd backend
cp .env.example .env
# Edit .env — add your MONGO_URI and JWT_SECRET
npm install
npm run dev          # runs on http://localhost:5000
```

### 3. Setup Frontend
```bash
cd frontend
cp .env.example .env
# For local dev, VITE_API_URL can be left blank (proxy handles it)
npm install
npm run dev          # runs on http://localhost:5173
```

---

## ☁️ Deployment Guide

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/lost-found-app.git
git push -u origin main
```

### Step 2 — Deploy Backend on Render
1. Go to [render.com](https://render.com) → **New → Web Service**
2. Connect your GitHub repo
3. Set **Root Directory** → `backend`
4. Set **Build Command** → `npm install`
5. Set **Start Command** → `npm start`
6. Add Environment Variables:
   - `MONGO_URI` → your MongoDB Atlas URI
   - `JWT_SECRET` → any long random string
   - `FRONTEND_URL` → (add after frontend is deployed)
7. Click **Create Web Service** and wait for deployment

### Step 3 — Deploy Frontend on Render
1. Go to Render → **New → Static Site**
2. Connect the same GitHub repo
3. Set **Root Directory** → `frontend`
4. Set **Build Command** → `npm install && npm run build`
5. Set **Publish Directory** → `dist`
6. Add Environment Variable:
   - `VITE_API_URL` → `https://YOUR-BACKEND-NAME.onrender.com/api`
7. Add a **Rewrite Rule**: Source `/*` → Destination `/index.html`
8. Click **Create Static Site**

### Step 4 — Update CORS
Go back to your **Backend** service on Render and update:
- `FRONTEND_URL` → `https://YOUR-FRONTEND-NAME.onrender.com`

---

## 🔐 Security Features
- Passwords hashed with **bcryptjs** (salt rounds: 10)
- Authentication via **JWT** (expires in 7 days)
- Protected routes — only logged-in users can access dashboard
- Owner-only — users can only edit/delete their own items
- Duplicate email registration is rejected

---

## 🛠 Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose ODM |
| Auth | JWT, bcryptjs |
| Build | Vite |
| Deploy | Render (backend + frontend) |

---

## 📋 Postman Testing
Import these requests into Postman / Thunder Client:

```
POST  http://localhost:5000/api/register
Body: { "name": "Test User", "email": "test@test.com", "password": "123456" }

POST  http://localhost:5000/api/login
Body: { "email": "test@test.com", "password": "123456" }

GET   http://localhost:5000/api/items
Headers: Authorization: Bearer <token>

POST  http://localhost:5000/api/items
Headers: Authorization: Bearer <token>
Body: { "itemName": "Keys", "description": "Silver keys", "type": "Lost",
        "location": "Library", "date": "2025-04-01", "contactInfo": "9999999999" }
```
# lost_and_found
