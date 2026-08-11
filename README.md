# MERN Stack Web Application Environment

This is a modern, pre-configured MERN (MongoDB, Express, React, Node.js) web application environment. The frontend is powered by React with Vite, and the backend is built with Express and Mongoose.

## Project Structure

```text
├── package.json          # Root configuration & startup scripts
├── README.md             # Development guide
├── backend/              # Node.js Express server
│   ├── config/           # Database configuration
│   ├── controllers/      # Route handler logic
│   ├── models/           # Mongoose schemas (MongoDB)
│   ├── routes/           # Express API endpoints
│   ├── server.js         # Backend bootstrap & middleware setup
│   └── package.json      # Backend dependencies
└── frontend/             # React SPA with Vite
    ├── src/              # React source files
    ├── vite.config.js    # Vite configuration & dev proxy
    └── package.json      # Frontend dependencies
```

## Prerequisites

Ensure you have the following installed on your system:
1. **Node.js** (v18 or higher recommended)
2. **MongoDB** (Ensure local MongoDB is running, or prepare a MongoDB Atlas connection string)

## Setup Instructions

### 1. Install Dependencies

Install all dependencies for root, backend, and frontend at once:

```bash
npm run install-all
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend/` directory (you can copy `backend/.env.example` as a template):

```bash
cp backend/.env.example backend/.env
```

Open `backend/.env` and update the configurations as needed:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/zephyrix_db
NODE_ENV=development
```

## Running the Application

To run both the Express backend and the React frontend in development mode simultaneously:

```bash
npm run dev
```

- **Frontend**: Running on [http://localhost:5173](http://localhost:5173)
- **Backend API**: Running on [http://localhost:5001](http://localhost:5001)

API requests from the React frontend are automatically proxied to the Express backend (configured via Vite's proxy settings in `frontend/vite.config.js`).
