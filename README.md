# School Management Mini System (MERN)

A full-stack mini project with:
- Admin authentication (JWT + bcrypt)
- Student CRUD
- Task/assignment CRUD linked to students
- Protected dashboard in React

## 1) Folder Structure

```text
backend/
  models/
  controllers/
  routes/
  middleware/
  config/
  server.js

frontend/
  src/
    components/
    pages/
    services/
    App.jsx
```

## 2) Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on: `http://localhost:5000`

### Important backend env variables
- `MONGO_URI`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Default admin auto-created on first run from `.env` values.

## 3) Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on Vite default: `http://localhost:5173`

## 4) API Endpoints

### Auth
- `POST /api/auth/login`

### Students (protected)
- `POST /api/students`
- `GET /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`

### Tasks (protected)
- `POST /api/tasks`
- `GET /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/complete`
- `DELETE /api/tasks/:id`

## 5) Feature Checklist

- JWT authentication and protected routes
- Bcrypt password hashing
- Admin-only login flow
- Student add/edit/delete/list
- Task assign/complete/delete/list (with student populate)
- Axios services + React Router navigation
- Search/filter students (bonus)
- Logout button (bonus)
- Loading indicators (bonus)
- Error/success messages in UI

## 6) Notes

- Ensure MongoDB is running locally before starting backend.
- Change `JWT_SECRET` and admin credentials for production usage.
