# ☁️ CloudBlog — AWS Notes & Blog App

A modern, production-ready Full Stack application built with React, Node.js, Express, MySQL, and AWS. Features a premium glassmorphism dark-mode UI, JWT authentication, searching, pagination, and Amazon S3 image uploads.

## 🌟 Features

- **JWT Authentication**: Secure user registration and login with bcrypt hashing.
- **RESTful API**: Built with Express and Sequelize ORM for MySQL.
- **AWS S3 Integration**: Automatically uploads blog images to an S3 bucket (with local fallback for dev without AWS credentials).
- **CRUD Operations**: Create, read, update, and delete posts (owner restricted).
- **Premium UI**: Dark mode, glassmorphism, responsive grid, animations.
- **Search & Pagination**: Client-side search and server-side pagination for efficiency.

## 🏗️ Architecture

```mermaid
graph TD
    Client[React Frontend] -->|REST API| API[Node/Express Backend]
    API -->|Reads/Writes| DB[(MySQL Database)]
    API -->|Image Uploads| S3[AWS S3 Bucket]
```

## 🚀 Quick Setup (Local Development)

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your local MySQL credentials
```

### 2. Database config
Make sure you have a local instance of MySQL running. The database schema (tables) will be **automatically created** on the first run via Sequelize.

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

### 4. Run the full stack

Open two terminal tabs:

**Tab 1 (Backend):**
```bash
cd backend
npm run dev
```

**Tab 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Visit the app at `http://localhost:5173`.

## ☁️ Deployment

See [AWS_DEPLOYMENT.md](./AWS_DEPLOYMENT.md) for step-by-step instructions on deploying this stack to an AWS EC2 instance, connecting to an RDS MySQL database, and serving images from an S3 bucket.
