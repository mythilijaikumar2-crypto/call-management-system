<p align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-brightgreen?style=for-the-badge&logo=mongodb&logoColor=white" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />
  <img src="https://img.shields.io/badge/Version-1.0.0-orange?style=for-the-badge" alt="Version" />
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" alt="Status" />
</p>

<h1 align="center">📞 Call Management System</h1>

<p align="center">
  <strong>A full-stack MERN application for managing customer calls, assigning tasks to employees, and tracking work progress — with role-based access for Admin, Manager, and Employee.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=flat-square&logo=jsonwebtokens&logoColor=white" />
</p>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Database Configuration](#-database-configuration)
- [API Documentation](#-api-documentation)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🧾 About the Project

**Call Management System** is a comprehensive web application designed to streamline customer call management within an organization. The system enables **Admin** users to create teams and employees, **Managers** to assign tasks to their teams, and **Employees** to update task statuses in real time.

Built using the **MERN Stack** (MongoDB, Express.js, React, Node.js), the application features a clean, responsive UI with a **light green & white** theme, secure JWT-based authentication, and support for file uploads in all formats.

### 🎯 Key Objectives

- Centralize customer call tracking and task management
- Enforce role-based access control (Admin → Manager → Employee)
- Enable real-time progress monitoring and reporting
- Provide a modern, responsive, and intuitive user interface

---

## ✨ Features

### 👑 Admin

| Feature             | Description                                |
| ------------------- | ------------------------------------------ |
| Dashboard Overview  | View system-wide statistics and analytics  |
| Team Management     | Create, edit, and delete teams             |
| Manager Management  | Add and manage managers, assign to teams   |
| Employee Management | Add, edit, and remove employees from teams |
| Task Oversight      | Monitor all tasks across the organization  |
| User Management     | Full CRUD operations for all user roles    |

### 👔 Manager

| Feature           | Description                               |
| ----------------- | ----------------------------------------- |
| Task Assignment   | Create and assign tasks to team employees |
| Progress Tracking | Monitor task completion status            |
| Team Overview     | View all team members and their workloads |

### 👤 Employee

| Feature        | Description                                            |
| -------------- | ------------------------------------------------------ |
| Task Dashboard | View assigned tasks and deadlines                      |
| Status Updates | Update task status (Pending → In Progress → Completed) |
| File Uploads   | Attach files of any format to tasks                    |
| Discussion     | Participate in task-related discussions                |

### 🔐 General

- **Secure Authentication** — JWT-based login with HTTP-only cookies
- **Role-Based Access Control** — Protected routes per user role
- **File Upload Support** — Multer-powered, supports all file formats
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile
- **Page Transitions** — Smooth animations via Framer Motion
- **Data Visualization** — Interactive charts using Recharts

---

## 🛠 Tech Stack

### Frontend

| Technology          | Purpose                       |
| ------------------- | ----------------------------- |
| **React 18**        | UI library                    |
| **Vite 5**          | Build tool & dev server       |
| **React Router v6** | Client-side routing           |
| **Axios**           | HTTP requests                 |
| **Framer Motion**   | Page transitions & animations |
| **Recharts**        | Data visualization & charts   |
| **React Icons**     | Icon library                  |
| **React CountUp**   | Animated number counters      |

### Backend

| Technology            | Purpose                         |
| --------------------- | ------------------------------- |
| **Node.js**           | Runtime environment             |
| **Express.js**        | Web framework                   |
| **Mongoose**          | MongoDB ODM                     |
| **JWT**               | Authentication tokens           |
| **bcryptjs**          | Password hashing                |
| **Multer**            | File upload handling            |
| **express-validator** | Input validation                |
| **cookie-parser**     | Cookie management               |
| **CORS**              | Cross-origin resource sharing   |
| **dotenv**            | Environment variable management |

### Database

| Technology  | Purpose        |
| ----------- | -------------- |
| **MongoDB** | NoSQL database |

---

## 📁 Folder Structure

```
call-management-system/
├── backend/
│   ├── config/              # Database connection configuration
│   ├── controllers/         # Route handler logic
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   └── managerController.js
│   ├── middleware/           # Custom middleware
│   │   ├── auth.js          # JWT authentication guard
│   │   ├── errorHandler.js  # Global error handler
│   │   └── upload.js        # Multer file upload config
│   ├── models/              # Mongoose data models
│   │   ├── Discussion.js
│   │   ├── Task.js
│   │   ├── Team.js
│   │   └── User.js
│   ├── routes/              # API route definitions
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   └── managerRoutes.js
│   ├── uploads/             # Uploaded files storage
│   ├── .env                 # Environment variables
│   ├── seed.js              # Database seeding script
│   ├── server.js            # Express app entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── LogoutModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PageTransition.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── UserTable.jsx
│   │   ├── context/         # React Context (Auth state)
│   │   ├── pages/           # Page-level components
│   │   │   ├── admin/       # Admin dashboard pages
│   │   │   ├── manager/     # Manager dashboard pages
│   │   │   ├── employee/    # Employee dashboard pages
│   │   │   └── Login.jsx    # Login page
│   │   ├── services/        # API service layer (Axios)
│   │   ├── App.jsx          # Root component & routing
│   │   ├── main.jsx         # App entry point
│   │   └── index.css        # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v18 or later) — [Download](https://nodejs.org/)
- **MongoDB** (v6 or later) — [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Git** — [Download](https://git-scm.com/)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/mythilijaikumar2-crypto/call-management-system.git
cd call-management-system
```

**2. Install backend dependencies**

```bash
cd backend
npm install
```

**3. Install frontend dependencies**

```bash
cd ../frontend
npm install
```

**4. Configure environment variables** (see [Environment Variables](#-environment-variables))

**5. Seed the database (optional)**

```bash
cd ../backend
npm run seed
```

**6. Start the backend server**

```bash
cd ../backend
npm run dev
```

**7. Start the frontend dev server** (in a new terminal)

```bash
cd ../frontend
npm run dev
```

**8. Open in browser**

```
Frontend: http://localhost:5173
Backend API: http://localhost:5000
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend/` directory with the following variables:

```env
# Server
PORT=5000

# MongoDB
MONGO_URI=mongodb://localhost:27017/callmanagement

# JWT Authentication
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

| Variable     | Description                 | Default                                    |
| ------------ | --------------------------- | ------------------------------------------ |
| `PORT`       | Backend server port         | `5000`                                     |
| `MONGO_URI`  | MongoDB connection string   | `mongodb://localhost:27017/callmanagement` |
| `JWT_SECRET` | Secret key for JWT tokens   | — (required)                               |
| `JWT_EXPIRE` | JWT token expiration period | `7d`                                       |

> ⚠️ **Important:** Never commit your `.env` file to version control. Use a strong, unique `JWT_SECRET` in production.

---

## 🗄 Database Configuration

### Local MongoDB

1. Install and start MongoDB Community Server
2. The application connects to `mongodb://localhost:27017/callmanagement` by default
3. Run the seed script to populate sample data:
   ```bash
   cd backend
   npm run seed
   ```

### MongoDB Atlas (Cloud)

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a database user and whitelist your IP
3. Get your connection string and update `MONGO_URI` in `.env`:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/callmanagement?retryWrites=true&w=majority
   ```

### Default Seed Data Credentials

After running `npm run seed`, use these credentials to log in:

| Role     | Email             | Password          |
| -------- | ----------------- | ----------------- |
| Admin    | _(check seed.js)_ | _(check seed.js)_ |
| Manager  | _(check seed.js)_ | _(check seed.js)_ |
| Employee | _(check seed.js)_ | _(check seed.js)_ |

> 💡 Review `backend/seed.js` for the complete list of seeded users and their credentials.

---

## 📡 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Authentication

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| `POST` | `/api/auth/login`    | User login        |
| `POST` | `/api/auth/register` | Register new user |
| `GET`  | `/api/auth/logout`   | User logout       |

### Admin Routes

| Method   | Endpoint               | Description              |
| -------- | ---------------------- | ------------------------ |
| `GET`    | `/api/admin/dashboard` | Get dashboard statistics |
| `GET`    | `/api/admin/users`     | List all users           |
| `POST`   | `/api/admin/users`     | Create a new user        |
| `PUT`    | `/api/admin/users/:id` | Update user details      |
| `DELETE` | `/api/admin/users/:id` | Delete a user            |
| `GET`    | `/api/admin/teams`     | List all teams           |
| `POST`   | `/api/admin/teams`     | Create a new team        |
| `GET`    | `/api/admin/tasks`     | List all tasks           |

### Manager Routes

| Method | Endpoint                 | Description          |
| ------ | ------------------------ | -------------------- |
| `GET`  | `/api/manager/tasks`     | View team tasks      |
| `POST` | `/api/manager/tasks`     | Create & assign task |
| `PUT`  | `/api/manager/tasks/:id` | Update task details  |

### Employee Routes

| Method | Endpoint                         | Description         |
| ------ | -------------------------------- | ------------------- |
| `GET`  | `/api/employee/tasks`            | View assigned tasks |
| `PUT`  | `/api/employee/tasks/:id`        | Update task status  |
| `POST` | `/api/employee/tasks/:id/upload` | Upload file to task |

> 🔒 All routes (except auth) require a valid JWT token via HTTP-only cookie.

---

## 📸 Screenshots

> Add your screenshots here to showcase the application.

| Page               | Screenshot                                                |
| ------------------ | --------------------------------------------------------- |
| Login Page         | ![Login Page](screenshots/login.png)                      |
| Admin Dashboard    | ![Admin Dashboard](screenshots/admin-dashboard.png)       |
| Team Management    | ![Team Management](screenshots/team-management.png)       |
| Manager Dashboard  | ![Manager Dashboard](screenshots/manager-dashboard.png)   |
| Employee Dashboard | ![Employee Dashboard](screenshots/employee-dashboard.png) |
| Task Management    | ![Task Management](screenshots/task-management.png)       |

> 💡 **Tip:** Create a `screenshots/` folder in the root directory and add your screenshots there.

---

## 🔮 Future Improvements

- [ ] 📊 **Advanced Analytics** — Detailed reports with export to PDF/Excel
- [ ] 🔔 **Real-Time Notifications** — Socket.IO powered live notifications
- [ ] 📧 **Email Integration** — Automated email alerts for task assignments
- [ ] 📱 **Mobile App** — React Native companion app
- [ ] 🌐 **Multi-Language Support** — i18n internationalization
- [ ] 📞 **Call Recording Integration** — Link recordings to customer records
- [ ] 🔍 **Advanced Search & Filters** — Full-text search across tasks and calls
- [ ] 📅 **Calendar View** — Visual calendar for task scheduling
- [ ] 🧪 **Unit & Integration Tests** — Jest + React Testing Library
- [ ] 🐳 **Docker Support** — Containerized deployment
- [ ] ☁️ **CI/CD Pipeline** — Automated testing and deployment
- [ ] 👥 **Activity Log** — Track all user actions and changes

---

## 🤝 Contributing

Contributions are what make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. **Fork** the repository
2. **Create** your feature branch
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** your changes
   ```bash
   git commit -m "Add some AmazingFeature"
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open** a Pull Request

### Contribution Guidelines

- Follow the existing code style and conventions
- Write meaningful commit messages
- Update documentation for any new features
- Test your changes thoroughly before submitting

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

```
MIT License

Copyright (c) 2026 Call Management System

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/mythilijaikumar2-crypto">mythilijaikumar2-crypto</a>
</p>

<p align="center">
  <a href="#-call-management-system">⬆ Back to Top</a>
</p>
