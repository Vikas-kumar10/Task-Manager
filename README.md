# Task Manager App (MERN Stack)

A full-stack Task Manager application built using the MERN stack with authentication, role-based access, and CRUD operations.

---

## 📌 Features

- 🔐 User Authentication (Register & Login)
- 🔑 JWT-based Authorization
- 👑 Role-based Access (User / Admin)
- 📝 Task Management (Create, Read, Update, Delete)
- 🛡️ Protected Routes
- ⚠️ Error Handling Middleware
- 🎨 Responsive UI with Tailwind CSS

---

## 🛠️ Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcrypt

### Frontend

- React.js
- Axios
- React Router
- Tailwind CSS

---

## 📂 Project Structure

project/
│
├── backend/
│ ├── src/
│ │ ├── config/
│ │ ├── controllers/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── middleware/
│ │ └── utils/
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ └── api/
│ └── package.json
│
└── README.md

---

## 🔗 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register user |
| POST   | /api/auth/login    | Login user    |

---

### 📝 Task Routes (Protected)

| Method | Endpoint       | Description         |
| ------ | -------------- | ------------------- |
| GET    | /api/tasks     | Get all tasks       |
| POST   | /api/tasks     | Create task         |
| PUT    | /api/tasks/:id | Update task         |
| DELETE | /api/tasks/:id | Delete task (Admin) |

---

## 🔐 Authentication Flow

1. User registers → password hashed using bcrypt
2. User logs in → JWT token generated
3. Token stored in frontend (localStorage)
4. Token sent in headers for protected routes
5. Backend verifies token using middleware

---

## 🛡️ Role-Based Access

- **User** → Can create, view, and update tasks
- **Admin** → Can delete tasks

---

## 🎨 UI Screens

- Login Page
- Register Page
- Dashboard (Task Cards UI)

---

## ⚠️ Important Notes

- `.env` file is ignored using `.gitignore`
- Do not expose your secrets publicly
- Ensure MongoDB is running or use MongoDB Atlas

---

---

## 👨‍💻 Author

Vikas Kumar
