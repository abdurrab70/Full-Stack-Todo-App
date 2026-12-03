 
# Full-Stack Todo App

A modern and responsive full-stack task management application built to help users organize, manage, and track their daily tasks efficiently.

## Overview

Full-Stack Todo App is a task management application with a React and TypeScript frontend and a Node.js backend. It provides an intuitive interface for creating, updating, filtering, and managing tasks.

## Features

- Create, update, and delete tasks
- Manage task status:
  - Pending
  - In Progress
  - Completed
- Set task priorities:
  - Low
  - Medium
  - High
- Filter tasks by status and priority
- Paginated task listing
- View individual task details
- Responsive and modern user interface
- API-based data management
- Toast notifications for user feedback

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Redux Toolkit
- RTK Query
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Router
- Sonner

### Backend
- Node.js
- Express.js
- TypeScript
- Bcryptjs
- MongoDB
- Mongoose

## Project Structure

```text
Full-Stack-Todo-App/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── ...
│   └── package.json
│
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/abdurrab70/Full-Stack-Todo-App.git
cd Full-Stack-Todo-App
```

### 2. Setup Backend

```bash
cd backend
pnpm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend development server:

```bash
pnpm run
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
pnpm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm dev
```

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URI` | MongoDB connection string |
| `VITE_API_URL` | Backend API base URL |

Make sure to configure the environment variable names according to your actual project configuration.

## Development

Run the frontend and backend in separate terminals during development.

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Future Improvements

- Dashboard analytics
- Task due dates and reminders
- Search functionality
- Dark and light theme support
- Improved task management experience

## Author

**Md. Abdur Rab**

MERN Stack & JavaScript Developer

- GitHub: [@abdurrab70](https://github.com/abdurrab70)

---

⭐ If you find this project useful, consider giving it a star!

**Built with passion and continuous learning.**
