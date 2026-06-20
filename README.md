# 📋 TaskFlow — Mini Project Management Portal

![TaskFlow Banner](https://img.shields.io/badge/TaskFlow-v1.0.0-6366f1?style=for-the-badge&logo=task&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat-square)

A full-stack, production-ready Mini Project Management Portal for tracking and managing tasks with a modern, responsive UI.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📋 **Task Dashboard** | View all tasks in a responsive card grid |
| ➕ **Create Tasks** | Add tasks with title, description, and status |
| ✅ **Complete Tasks** | Mark tasks as completed with one click |
| 🗑️ **Delete Tasks** | Remove tasks with confirmation |
| 🔍 **Search** | Search tasks by title or description in real-time |
| 🔽 **Filter** | Filter tasks by Pending / In Progress / Completed |
| 📊 **Statistics** | Live dashboard stats for all task statuses |
| 🌙 **Dark Mode** | Toggle with persistent localStorage preference |
| 📱 **Responsive** | Mobile-first, works on all screen sizes |
| ⚡ **Validation** | Inline form validation with character counter |

---

## 🛠️ Tech Stack

### Frontend
- **React 19** — UI library
- **React Router DOM 7** — Client-side routing
- **Axios** — HTTP client with interceptors
- **Bootstrap 5** — Responsive UI framework
- **Vite 8** — Lightning-fast build tool

### Backend
- **Node.js 18+** — JavaScript runtime
- **Express.js** — Web framework
- **MongoDB Atlas** — Cloud database
- **Mongoose** — MongoDB ODM
- **dotenv** — Environment variable management
- **cors** — Cross-Origin Resource Sharing

---

## 📁 Folder Structure

```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── AddTask.jsx
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── .env.example
│   ├── vite.config.js
│   └── vercel.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── server.js
│   ├── .env
│   └── .env.example
│
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file (copy from `.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/taskmanager?retryWrites=true&w=majority
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file (copy from `.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🌍 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `NODE_ENV` | Environment | `development` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## 📡 API Documentation

### Base URL
- **Development**: `http://localhost:5000/api`
- **Production**: `https://your-backend.onrender.com/api`

---

### `GET /api/tasks`
Returns all tasks sorted by creation date (newest first).

**Response `200 OK`:**
```json
[
  {
    "_id": "665e8a2b3f1c2d4e5f6a7b8c",
    "title": "Build Login Page",
    "description": "Create a responsive login page using Bootstrap 5 with form validation",
    "status": "In Progress",
    "created_at": "2024-06-04T10:30:00.000Z"
  }
]
```

---

### `POST /api/tasks`
Creates a new task.

**Request Body:**
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page using Bootstrap 5 with form validation",
  "status": "Pending"
}
```

**Validation:**
- `title` — required, max 100 chars
- `description` — required, minimum 20 characters
- `status` — optional, defaults to `"Pending"` (enum: `Pending`, `In Progress`, `Completed`)

**Response `201 Created`:**
```json
{
  "_id": "665e8a2b3f1c2d4e5f6a7b8c",
  "title": "Build Login Page",
  "description": "Create a responsive login page using Bootstrap 5 with form validation",
  "status": "Pending",
  "created_at": "2024-06-04T10:30:00.000Z"
}
```

---

### `PUT /api/tasks/:id`
Updates a task (typically status).

**Request Body:**
```json
{
  "status": "Completed"
}
```

**Response `200 OK`:** Updated task object.

---

### `DELETE /api/tasks/:id`
Deletes a task by ID.

**Response `200 OK`:**
```json
{
  "message": "Task deleted"
}
```

---

## 🌐 Deployment

### MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Create a database user (username + password)
4. Whitelist IP `0.0.0.0/0` in Network Access
5. Get the connection string: **Connect → Drivers → Copy**
6. Replace `<username>` and `<password>` in your `.env`

---

### Backend — Render Deployment

1. Push your code to GitHub
2. Go to [Render.com](https://render.com) → **New Web Service**
3. Connect your repository, set **Root Directory** to `backend`
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   - `MONGODB_URI` → your Atlas URI
   - `NODE_ENV` → `production`
   - `PORT` → `5000`
6. After deploy, copy your Render URL (e.g. `https://taskflow-api.onrender.com`)
7. Update `server.js` CORS origin with your Vercel frontend URL

---

### Frontend — Vercel Deployment

1. Push your code to GitHub
2. Go to [Vercel.com](https://vercel.com) → **New Project**
3. Import repository, set **Root Directory** to `frontend`
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add environment variable:
   - `VITE_API_URL` → your Render backend URL + `/api`
6. Deploy!

---

## 🔄 Git Commit History

```bash
# Phase 1
git commit -m "feat(backend): setup express server and mongodb integration"

# Phase 2
git commit -m "feat(frontend): build dashboard and task management ui"

# Phase 3
git commit -m "feat(api): implement task management endpoints"

# Phase 4
git commit -m "feat(frontend): connect dashboard with backend services"

# Phase 5
git commit -m "feat(ui): add dashboard analytics and dark mode"

# Phase 6
git commit -m "chore(deployment): prepare project for vercel and render"

# Phase 7
git commit -m "docs: add complete project documentation"
```

---

## 📸 Screenshots

| Dashboard (Light) | Dashboard (Dark) |
|---|---|
| Stats, filter, and task cards | Dark mode with theme toggle |

| Add Task | Empty State |
|---|---|
| Form with validation | Empty dashboard with CTA |

---

## 🤝 Contributing

1. Fork the repository
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m "feat: add amazing feature"`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

ISC License — see [LICENSE](LICENSE) for details.

---

<div align="center">
  Built with ❤️ using React + Express + MongoDB
</div>
