

https://github.com/user-attachments/assets/648c362a-414d-4e6d-8b89-34c752c210d1


# Practical Exam Node.js Project

A full-stack Node.js REST API with Express, MongoDB, JWT authentication, and role-based access control (RBAC).

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Authentication & Authorization](#authentication--authorization)
- [Database Schema](#database-schema)
- [Usage Examples](#usage-examples)
- [Error Handling](#error-handling)

---

## ✨ Features

✅ **User Authentication** – Register, login, logout with JWT tokens  
✅ **Role-Based Access Control (RBAC)** – Admin and User roles with different permissions  
✅ **Product Management** – Create, read, update, delete products  
✅ **Category Support** – Manage product categories  
✅ **User-Specific Products** – Track products associated with each user  
✅ **Secure Password Storage** – Bcrypt hashing for passwords  
✅ **Token-Based Authorization** – JWT stored in cookies and headers  
✅ **MongoDB Integration** – Persistent data storage with Mongoose ODM  
✅ **ECMAScript Modules (ESM)** – Modern JavaScript module system  

---

## 🛠️ Tech Stack

- **Runtime:** Node.js (v14+)
- **Framework:** Express.js 4.18
- **Database:** MongoDB 7.0+
- **Authentication:** JWT (jsonwebtoken), Bcrypt.js
- **Module System:** ESM (import/export)
- **Environment:** dotenv
- **HTTP Utilities:** Cookie Parser

---

## 📁 Project Structure

```
practical-exam-node/
├── app.js                          # Express app entry point
├── config/
│   └── db.js                       # MongoDB connection setup
├── controllers/
│   ├── authController.js           # Authentication logic (register, login, logout)
│   ├── productController.js        # Product CRUD operations
│   └── categoryController.js       # Category management
├── middleware/
│   ├── auth.js                     # JWT verification & role checking
│   └── Httperror.js                # Error handling utility
├── models/
│   ├── User.js                     # User schema with password hashing
│   ├── Product.js                  # Product schema
│   └── Category.js                 # Category schema
├── routes/
│   ├── auth.js                     # Auth endpoints
│   ├── products.js                 # Product endpoints (protected)
│   └── categories.js               # Category endpoints (admin only)
├── package.json                    # Dependencies & scripts
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
└── README.md                       # Project documentation
```

---

## 🚀 Setup & Installation

### Prerequisites

- **Node.js** v14 or higher
- **npm** v6 or higher
- **MongoDB** running locally or connection string to MongoDB Atlas

### Step 1: Clone & Install

```bash
# Navigate to project directory
cd practical-exam-node

# Install dependencies
npm install
```

### Step 2: Environment Setup

Create a `.env` file in the project root by copying `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` with your settings (see below).

### Step 3: Start the Server

**Development Mode** (with auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

Server will run on `http://localhost:3000` (or your configured PORT).

---

## 🔐 Environment Variables

Create a `.env` file with these variables:

```env
# Server Port
PORT=3000

# MongoDB Connection String
MONGO_URI=mongodb://localhost:27017/practical_exam_db
# Or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/practical_exam_db

# JWT Secret (use a strong, random string)
JWT_SECRET=your_super_secret_jwt_key_here_change_this

# JWT Token Expiration
JWT_EXPIRES_IN=7d
```

---

## 🔌 API Endpoints

### Authentication Routes

#### 1. Register User
```http
POST /register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "secure_password123",
  "role": "user"        // "user" or "admin" (optional, defaults to "user")
}
```

**Response (201)**:
```json
{
  "id": "507f1f77bcf86cd799439011",
  "username": "john_doe"
}
```

---

#### 2. Login User
```http
POST /login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "secure_password123"
}
```

**Response (200)**:
```json
{
  "message": "Logged in",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

> ✅ Token is automatically set in an `httpOnly` cookie for security.

---

#### 3. Logout
```http
POST /logout
```

**Response (200)**:
```json
{
  "message": "Logged out"
}
```

---

#### 4. Get Current User Profile
```http
GET /me
Authorization: Bearer <token>
```

**Response (200)**:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "username": "john_doe",
  "role": "user",
  "products": [
    { "_id": "...", "name": "Product 1", ... }
  ],
  "createdAt": "2024-05-19T10:30:00Z",
  "updatedAt": "2024-05-19T10:30:00Z"
}
```

---

### Product Routes (Protected - Requires Authentication)

#### 5. Create Product
```http
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 1299.99,
  "category": "507f1f77bcf86cd799439012"  // Category ID (optional)
}
```

**Response (201)**:
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 1299.99,
  "owner": "507f1f77bcf86cd799439011",
  "category": "507f1f77bcf86cd799439012",
  "createdAt": "2024-05-19T10:30:00Z",
  "updatedAt": "2024-05-19T10:30:00Z"
}
```

---

#### 6. Get User's Products
```http
GET /products
Authorization: Bearer <token>

# Optional query parameters:
# ?category=507f1f77bcf86cd799439012
```

**Response (200)**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 1299.99,
    "owner": {
      "_id": "507f1f77bcf86cd799439011",
      "username": "john_doe"
    },
    "category": { "_id": "507f1f77bcf86cd799439012", "name": "Electronics" }
  }
]
```

---

#### 7. Get Single Product
```http
GET /products/:id
Authorization: Bearer <token>
```

**Response (200)**:
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 1299.99,
  "owner": { "_id": "507f1f77bcf86cd799439011", "username": "john_doe" },
  "category": { "_id": "507f1f77bcf86cd799439012", "name": "Electronics" }
}
```

---

#### 8. Update Product
```http
PUT /products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Laptop",
  "price": 999.99
}
```

**Response (200)**:
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "name": "Updated Laptop",
  "price": 999.99,
  ...
}
```

---

#### 9. Delete Product
```http
DELETE /products/:id
Authorization: Bearer <token>
```

**Response (200)**:
```json
{
  "message": "Deleted"
}
```

---

### Category Routes (Admin Only)

#### 10. Get All Categories
```http
GET /categories
Authorization: Bearer <token>
```

**Response (200)**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Electronics",
    "createdAt": "2024-05-19T10:30:00Z",
    "updatedAt": "2024-05-19T10:30:00Z"
  },
  {
    "_id": "507f1f77bcf86cd799439014",
    "name": "Books"
  }
]
```

---

#### 11. Create Category (Admin Only)
```http
POST /categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Electronics"
}
```

**Response (201)**: Category object

---

#### 12. Update Category (Admin Only)
```http
PUT /categories/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Digital Electronics"
}
```

---

#### 13. Delete Category (Admin Only)
```http
DELETE /categories/:id
Authorization: Bearer <token>
```

**Response (200)**:
```json
{
  "message": "Deleted"
}
```

---

## 🔑 Authentication & Authorization

### JWT Token Flow

1. **Register/Login** → Server generates JWT token
2. **Token Storage** → Token set in `httpOnly` cookie (secure, not accessible via JS)
3. **Token Transmission** → Client sends token via:
   - Cookie (automatic)
   - Header: `Authorization: Bearer <token>`
4. **Verification** → Middleware validates token before accessing protected routes
5. **Payload** → JWT contains:
   ```json
   {
     "id": "user_id",
     "username": "username",
     "role": "user|admin"
   }
   ```

### Role-Based Access Control (RBAC)

| Endpoint | User | Admin |
|----------|------|-------|
| `/register` | ✅ | ✅ |
| `/login` | ✅ | ✅ |
| `/logout` | ✅ | ✅ |
| `/me` | ✅ | ✅ |
| POST `/products` | ✅ | ✅ |
| GET `/products` | ✅ (own only) | ✅ (all) |
| PUT `/products/:id` | ✅ (own only) | ✅ |
| DELETE `/products/:id` | ✅ (own only) | ✅ |
| POST `/categories` | ❌ | ✅ |
| GET `/categories` | ✅ | ✅ |
| PUT `/categories/:id` | ❌ | ✅ |
| DELETE `/categories/:id` | ❌ | ✅ |

---

## 🗄️ Database Schema

### User Schema
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  password: String (hashed, required),
  role: String (enum: ['admin', 'user'], default: 'user'),
  products: [ObjectId] (references to Product),
  createdAt: Date,
  updatedAt: Date
}
```

### Product Schema
```javascript
{
  _id: ObjectId,
  name: String (required),
  description: String,
  price: Number (default: 0),
  category: ObjectId (reference to Category),
  owner: ObjectId (reference to User, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Category Schema
```javascript
{
  _id: ObjectId,
  name: String (unique, required),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 💡 Usage Examples

### Using cURL

#### Register
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username": "alice", "password": "pass123"}'
```

#### Login
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username": "alice", "password": "pass123"}' \
  -c cookies.txt
```

#### Create Product
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name": "Phone", "price": 599}'
```

#### Get Products
```bash
curl -X GET http://localhost:3000/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -b cookies.txt
```

### Using Postman

1. **Set Base URL** as environment variable: `{{baseUrl}} = http://localhost:3000`
2. **Register Request**:
   - Method: `POST`
   - URL: `{{baseUrl}}/register`
   - Body (JSON): `{"username": "test", "password": "pass123"}`
3. **Login Request**:
   - Method: `POST`
   - URL: `{{baseUrl}}/login`
   - Body (JSON): `{"username": "test", "password": "pass123"}`
   - Extract token and set as environment variable
4. **Protected Requests**:
   - Add header: `Authorization: Bearer {{token}}`

---

## ❌ Error Handling

All errors return appropriate HTTP status codes with JSON responses:

```json
{
  "message": "Error description",
  "error": "Optional error details"
}
```

### Common Status Codes

| Code | Meaning |
|------|---------|
| `200` | OK – Request successful |
| `201` | Created – Resource created successfully |
| `400` | Bad Request – Invalid input or missing fields |
| `401` | Unauthorized – No token or invalid token |
| `403` | Forbidden – User lacks required permissions |
| `404` | Not Found – Resource not found |
| `500` | Server Error – Internal server error |

### Example Error Response

```json
{
  "message": "Invalid credentials",
  "error": "Username or password is incorrect"
}
```

---

## 🔄 Workflow Example

1. **User registers** → POST `/register`
2. **User logs in** → POST `/login` (receives JWT token)
3. **User creates product** → POST `/products` (with JWT)
4. **User views products** → GET `/products` (with JWT)
5. **User updates product** → PUT `/products/:id` (with JWT)
6. **Admin creates category** → POST `/categories` (admin JWT)
7. **Admin manages categories** → PUT/DELETE `/categories/:id` (admin JWT)
8. **User logs out** → POST `/logout`

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: MongoDB connection error
```
✅ Check `MONGO_URI` in `.env`  
✅ Ensure MongoDB service is running  
✅ Verify firewall/network access

### JWT Token Expired
```
Error: Invalid token
```
✅ Login again to get a new token  
✅ Check `JWT_EXPIRES_IN` setting

### Port Already in Use
```
Error: EADDRINUSE: address already in use :::3000
```
✅ Change `PORT` in `.env`  
✅ Kill process: `lsof -i :3000` (Mac/Linux) or `netstat -ano | findstr :3000` (Windows)

---

## 📄 License

MIT License – Feel free to use this project for learning and development.

---

## 📞 Support

For issues or questions, check:
- Project documentation
- Express.js docs: https://expressjs.com/
- MongoDB docs: https://docs.mongodb.com/
- JWT docs: https://jwt.io/

---

**Happy coding! 🚀**


