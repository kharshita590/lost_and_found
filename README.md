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
