# 🚀 Freelance Platform API

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)
![Express](https://img.shields.io/badge/Express-5.1.0-blue.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-8.18.0-green.svg)
![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)

**Modern freelance job platform API - Node.js Bootcamp Final Project**

</div>

## 📋 About the Project

**A comprehensive freelance marketplace API** that connects freelancers with employers. Freelancers can bid on projects, employers can hire talent, and both can communicate through integrated messaging and rating systems.

### 🎯 Core Functions

- **Freelancers:** Create profiles, bid on projects, showcase portfolios
- **Employers:** Post projects, evaluate bids, hire freelancers
- **Both:** Secure messaging, mutual reviews, payment tracking

## ✨ Features

- 🔐 **JWT Authentication** - Secure login/registration system
- 👥 **Role Management** - Freelancer, Employer, Admin roles
- 📝 **Project Management** - CRUD operations, filtering
- 💰 **Bidding System** - Bid submission/acceptance
- 💬 **Messaging** - Inter-user communication
- ⭐ **Rating System** - Rating and review functionality
- 📚 **Swagger Docs** - Interactive API documentation
- 🛡️ **Security** - Rate limiting, CORS, validation

## 🚀 Installation

### Requirements

- Node.js v18+
- MongoDB v7.0+
- Docker (optional)

### 📦 Quick Start

```bash
# Clone the project
git clone https://github.com/yourusername/freelance-platform-api.git
cd freelance-platform-api

# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Run
npm run dev
```

### 🐳 With Docker

```bash
# Start all services
docker-compose up --build

# Run in background
docker-compose up -d --build
```

### 🌐 Demo & Access

- **Live API:** https://your-api.herokuapp.com _(Deploy to see live)_
- **Swagger Docs:** http://localhost:3000/api-docs
- **Postman Collection:** [Download here](./docs/postman-collection.json)
- **Health Check:** http://localhost:3000/health

### 🚨 Common Issues

- **MongoDB Connection:** Make sure MongoDB is running on port 27017
- **JWT Secret:** Must be at least 32 characters long
- **Node Version:** Use Node.js 18+ (check with `node --version`)
- **Port Conflict:** If port 3000 is busy, change PORT in .env file

## 📂 Project Structure

```
src/
├── config/         # Configuration
├── controllers/    # Business logic
├── middlewares/    # Express middleware
├── models/         # MongoDB schemas
├── routes/         # API endpoints
├── utils/          # Helper functions
├── validators/     # Input validation
└── app.js          # Express app
```

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint                    | Description       | Auth |
| ------ | --------------------------- | ----------------- | ---- |
| `POST` | `/api/auth/register`        | User registration | ❌   |
| `POST` | `/api/auth/login`           | Login             | ❌   |
| `POST` | `/api/auth/refresh`         | Token refresh     | ❌   |
| `POST` | `/api/auth/logout`          | Logout            | ✅   |
| `POST` | `/api/auth/forgot-password` | Password reset    | ❌   |

### 👤 Users

| Method | Endpoint              | Description     | Auth | Role |
| ------ | --------------------- | --------------- | ---- | ---- |
| `GET`  | `/api/users/profile`  | View profile    | ✅   | Any  |
| `PUT`  | `/api/users/profile`  | Update profile  | ✅   | Any  |
| `PUT`  | `/api/users/password` | Change password | ✅   | Any  |
| `GET`  | `/api/users/:id`      | User details    | ✅   | Any  |

### 📝 Projects

| Method   | Endpoint                 | Description                          | Auth | Role     |
| -------- | ------------------------ | ------------------------------------ | ---- | -------- |
| `GET`    | `/api/projects`          | Project list (filtering, pagination) | ❌   | -        |
| `POST`   | `/api/projects`          | Create project                       | ✅   | Employer |
| `GET`    | `/api/projects/:id`      | Project details                      | ❌   | -        |
| `PUT`    | `/api/projects/:id`      | Update project                       | ✅   | Owner    |
| `DELETE` | `/api/projects/:id`      | Delete project                       | ✅   | Owner    |
| `GET`    | `/api/projects/:id/bids` | Project bids                         | ✅   | Owner    |

### 💰 Bids

| Method   | Endpoint               | Description | Auth | Role       |
| -------- | ---------------------- | ----------- | ---- | ---------- |
| `POST`   | `/api/bids`            | Submit bid  | ✅   | Freelancer |
| `GET`    | `/api/bids/my-bids`    | My bids     | ✅   | Any        |
| `PUT`    | `/api/bids/:id`        | Update bid  | ✅   | Owner      |
| `DELETE` | `/api/bids/:id`        | Delete bid  | ✅   | Owner      |
| `PUT`    | `/api/bids/:id/accept` | Accept bid  | ✅   | Employer   |
| `PUT`    | `/api/bids/:id/reject` | Reject bid  | ✅   | Employer   |

### 💬 Messages & Reviews

| Method | Endpoint                      | Description       | Auth |
| ------ | ----------------------------- | ----------------- | ---- |
| `POST` | `/api/messages`               | Send message      | ✅   |
| `GET`  | `/api/messages/conversations` | Conversation list | ✅   |
| `GET`  | `/api/messages/:userId`       | Message history   | ✅   |
| `POST` | `/api/reviews`                | Create review     | ✅   |
| `GET`  | `/api/reviews/user/:userId`   | User reviews      | ❌   |

### � Exanmple API Responses

**Successful Login Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "freelancer"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Project List Response:**

```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "64f8a1b2c3d4e5f6a7b8c9d1",
        "title": "E-commerce Website Development",
        "budget": 2500,
        "category": "web-development",
        "status": "open",
        "employer": {
          "name": "Tech Company",
          "company": "TechCorp Inc."
        }
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "total": 47
    }
  }
}
```

## ⚡ Performance & Limitations

- **Rate Limiting:** 100 requests per 15 minutes per IP
- **File Upload:** Max 5MB per file (future feature)
- **Database:** Optimized for up to 10k concurrent users
- **Pagination:** Max 100 items per page
- **JWT Expiry:** Access tokens expire in 15 minutes
- **Response Time:** Average <200ms for most endpoints

## 📚 Technology Stack

- **Backend:** Node.js v18+, Express.js v5.1.0
- **Database:** MongoDB v8.18.0, Mongoose ODM
- **Auth:** JWT, bcryptjs
- **Security:** Helmet, CORS, Rate limiting
- **Validation:** express-validator
- **Docs:** Swagger UI
- **Container:** Docker & Docker Compose

## 🔐 Authentication & Security

### JWT Token Structure

```javascript
// Access Token (15 minutes)
{
  "userId": "64f8a1b2c3d4e5f6a7b8c9d0",
  "email": "user@example.com",
  "role": "freelancer",
  "iat": 1694123456,
  "exp": 1694124356
}
```

### Role-Based Access

| Role           | Permissions                                 | Restrictions                         |
| -------------- | ------------------------------------------- | ------------------------------------ |
| **Freelancer** | ✅ Bid on projects<br>✅ Message employers  | ❌ Create projects<br>❌ Accept bids |
| **Employer**   | ✅ Create projects<br>✅ Accept/reject bids | ❌ Bid on projects                   |
| **Admin**      | ✅ All permissions<br>✅ User management    | -                                    |

## ⚙️ Environment Variables

```bash
# Server Configuration
NODE_ENV=development
PORT=3000

# Database
MONGODB_URI=mongodb://localhost:27017/freelance-platform
# or MongoDB Atlas: mongodb+srv://user:pass@cluster.mongodb.net/dbname

# JWT Secrets
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=30d

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Security
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
```

## 📖 Usage Examples

### Authentication Flow

```javascript
// 1. User registration
const registerResponse = await fetch("/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "John Doe",
    email: "john@example.com",
    password: "SecurePass123!",
    role: "freelancer",
  }),
});

// 2. Login
const loginResponse = await fetch("/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "john@example.com",
    password: "SecurePass123!",
  }),
});

const { accessToken, refreshToken } = await loginResponse.json();

// 3. Access protected endpoint
const profileResponse = await fetch("/api/users/profile", {
  headers: {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  },
});
```

### Project Management

```javascript
// Create project
const createProject = await fetch("/api/projects", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: "E-commerce Website Development",
    description: "Need a modern e-commerce platform...",
    category: "web-development",
    budget: 2500,
    deadline: "2024-12-31",
    requiredSkills: ["React", "Node.js", "MongoDB"],
  }),
});

// Filter projects
const searchProjects = await fetch(
  "/api/projects?category=web-development&budget_min=500&page=1&limit=10"
);
```

## 🚀 Production Deployment

### Docker Production

```bash
# Production build
docker-compose -f docker-compose.prod.yml up -d

# Scaling
docker-compose up --scale api=3
```

### Health Check

```bash
curl http://localhost:3000/health

# Response:
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 3600,
  "database": "connected"
}
```

## 🤝 Contributing

1. **Fork & Clone**

   ```bash
   git clone https://github.com/yourusername/freelance-platform-api.git
   cd freelance-platform-api
   ```

2. **Development Setup**

   ```bash
   npm install
   cp .env.example .env
   npm run dev
   ```

3. **Create Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   git commit -m "feat: add amazing feature"
   git push origin feature/amazing-feature
   ```

## 👨‍💻 Developer

**Yusuf Arslan**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/yusuf4rslan)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/yusuf4rslan/)

## � Trcoubleshooting

### Common Issues & Solutions

**MongoDB Connection Error:**

```bash
# Check if MongoDB is running
docker ps | grep mongo
# or
brew services list | grep mongodb
```

**JWT Token Invalid:**

```bash
# Verify JWT_SECRET length
echo $JWT_SECRET | wc -c  # Should be 32+ characters
```

**Port Already in Use:**

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# or change PORT in .env file
```

**Docker Issues:**

```bash
# Reset Docker containers
docker-compose down -v
docker-compose up --build
```

## 📊 API Testing

### Postman Collection

Import the [Postman collection](./docs/postman-collection.json) for easy API testing.

### Sample Test Requests

```bash
# Health check
curl http://localhost:3000/health

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","role":"freelancer"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details.

---

<div align="center">

⭐ **If you liked this project, don't forget to give it a star!** ⭐

![GitHub stars](https://img.shields.io/github/stars/yourusername/freelance-platform-api?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/freelance-platform-api?style=social)

_Made with ❤️ by [Yusuf Arslan](https://github.com/yusuf4rslan)_

</div>

