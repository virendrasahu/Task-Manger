# 🚀 TaskFlow - Mini SaaS Task Management System

## 📌 Overview

**TaskFlow** is a full-stack SaaS-based task management application where users can securely register, log in, and manage their personal tasks. Each user has a private workspace, ensuring complete data isolation and security.

This project demonstrates real-world full-stack development using modern technologies, focusing on authentication, database relationships, and scalable architecture.

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* JavaScript (ES6+)

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL (Hosted on Supabase)
* Sequelize ORM

### Authentication

* bcrypt (password hashing)
* JSON Web Token (JWT)

### Deployment

* Frontend: Vercel
* Backend: Render
* Database: Supabase

---

## ✨ Features

* 🔐 User Authentication (Signup & Login)
* 🔑 Secure password hashing using bcrypt
* 🪪 JWT-based session management
* 📋 Create, Read, Update, Delete (CRUD) tasks
* 👤 User-specific task management (no data leakage)
* ✅ Mark tasks as completed/pending
* ❌ Delete tasks
* ⚡ Responsive UI with Tailwind CSS
* 🚫 Protected API routes using middleware

---

## 🏗️ Project Structure

```
Mini-SaaS-Task-App/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone the Repository

```
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

---

### 🔹 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
PORT=5000
DB_URI=your_supabase_postgres_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```
npm run dev
```

---

### 🔹 3. Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints

### Auth Routes

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| POST   | /api/auth/signup | Register new user |
| POST   | /api/auth/login  | Login user        |

---

### Task Routes (Protected)

| Method | Endpoint       | Description    |
| ------ | -------------- | -------------- |
| GET    | /api/tasks     | Get user tasks |
| POST   | /api/tasks     | Create task    |
| PUT    | /api/tasks/:id | Update task    |
| DELETE | /api/tasks/:id | Delete task    |

---

## 🔐 Authentication Flow

1. User signs up with email & password
2. Password is hashed using bcrypt
3. On login, JWT token is generated
4. Token is stored in localStorage
5. All protected routes require JWT

---

## 🌐 Deployment Links

* 🔗 Frontend: https://your-frontend-url.vercel.app
* 🔗 Backend: https://your-backend-url.onrender.com

---

## ⚠️ Environment Variables

| Variable   | Description                           |
| ---------- | ------------------------------------- |
| DB_URI     | Supabase PostgreSQL connection string |
| JWT_SECRET | Secret key for JWT                    |
| PORT       | Backend server port                   |

---

## 🧪 Future Enhancements

* 🔍 Task filtering (Completed / Pending)
* 📅 Due dates & reminders
* 🌙 Dark mode
* 🔔 Notifications
* 📊 Dashboard analytics

---

## 👨‍💻 Author

**Virendra Sahu**

* GitHub: https://github.com/virendrasahu
* LinkedIn: https://linkedin.com/in/virendra-sahu-14117121a

---

## 📄 License

This project is for educational and assessment purposes.

---

## ⭐ Acknowledgment

This project was built as part of a Full Stack Developer assessment to demonstrate practical SaaS application development skills.

---
