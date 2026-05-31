# NODEJS RESTful Shop API Docs

A RESTful E-Commerce API built with **Node.js**, **Express.js**, and **MongoDB Atlas**. This project demonstrates CRUD operations, JWT authentication, password hashing, file uploads, and database relationships using Mongoose.

## 👨‍💻 Author

**Virendra D. Veram**
## 🌐 Socials:
[![Behance](https://img.shields.io/badge/Behance-1769ff?logo=behance&logoColor=white)](https://behance.net/dhirukumar) [![LinkedIn](https://img.shields.io/badge/LinkedIn-%230077B5.svg?logo=linkedin&logoColor=white)](https://linkedin.com/in/dharmendraverma95) 


College Project – RESTful API using Node.js, Express.js, MongoDB Atlas, JWT Authentication, and Multer.

## 🚀 Features

* User Registration & Login
* JWT Authentication & Authorization
* Password Hashing with bcrypt
* Product CRUD Operations
* Order CRUD Operations
* MongoDB Atlas Integration
* File Uploads using Multer
* Protected Routes
* Request Logging with Morgan
* Environment Variable Management using dotenv
* RESTful API Architecture

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JSON Web Token (JWT)
* bcrypt
* Multer
* Morgan
* Body Parser
* Dotenv
* Nodemon

---

## 📁 Project Structure

```text
rest-shop/
│
├── api/
│   ├── controllers/
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── user.js
│   │
│   ├── models/
│   │   ├── product.js
│   │   ├── order.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── user.js
│   │
│   └── middleware/
│       └── check-auth.js
│
├── upload/
├── app.js
├── server.js
├── package.json
└── .env
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/rest-shop.git
cd rest-shop
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Create a `.env` file in the project root:

```env
MONGO_ATLAS_PW=your_mongodb_password
JWT_KEY=your_secret_key
PORT=3000
```

### 4. Start the Server

```bash
npm start
```

Server will run on:

```text
http://localhost:3000
```

---

## 🔐 Authentication

This API uses **JSON Web Tokens (JWT)** for securing routes.

### Login Response

```json
{
  "message": "Auth successful",
  "token": "JWT_TOKEN"
}
```

### Authorization Header

Include the token in request headers:

```http
Authorization: Bearer JWT_TOKEN
```

### Token Expiration

```text
1 Hour
```

---

## 🗄️ Database Models

### User

```json
{
  "_id": "ObjectId",
  "email": "user@example.com",
  "password": "hashed_password"
}
```

#### Validation

* Unique Email
* Valid Email Format
* Password Encrypted with bcrypt

---

### Product

```json
{
  "_id": "ObjectId",
  "name": "Laptop",
  "price": 50000,
  "productImage": "upload/image.jpg"
}
```

---

### Order

```json
{
  "_id": "ObjectId",
  "product": "Product ObjectId",
  "quantity": 2
}
```

---

# 📌 API Endpoints

## User Routes

### Register User

**POST** `/user/signup`

Request Body:

```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "message": "User created"
}
```

---

### Login User

**POST** `/user/login`

Request Body:

```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "message": "Auth successful",
  "token": "JWT_TOKEN"
}
```

---

### Delete User

**DELETE** `/user/:userId`

🔒 Authentication Required

Response:

```json
{
  "message": "User deleted"
}
```

---

## Product Routes

### Get All Products

**GET** `/products`

🔒 Authentication Required

Response:

```json
{
  "count": 1,
  "products": []
}
```

---

### Create Product

**POST** `/products`

🔒 Authentication Required

Content-Type:

```text
multipart/form-data
```

Fields:

| Field        | Type       |
| ------------ | ---------- |
| name         | String     |
| price        | Number     |
| productImage | Image File |

Supported Image Types:

* JPEG
* PNG

Maximum Upload Size:

```text
5 MB
```

Response:

```json
{
  "message": "Created product successfully"
}
```

---

### Get Single Product

**GET** `/products/:productId`

🔒 Authentication Required

Response:

```json
{
  "product": {
    "_id": "PRODUCT_ID",
    "name": "Laptop",
    "price": 50000,
    "productImage": "upload/image.jpg"
  }
}
```

---

### Update Product

**PATCH** `/products/:productId`

🔒 Authentication Required

Request Body:

```json
[
  {
    "propName": "price",
    "value": 45000
  }
]
```

Response:

```json
{
  "message": "Product updated"
}
```

---

### Delete Product

**DELETE** `/products/:productId`

🔒 Authentication Required

Response:

```json
{
  "message": "Product deleted!"
}
```

---

## Order Routes

### Get All Orders

**GET** `/orders`

🔒 Authentication Required

Response:

```json
{
  "count": 1,
  "orders": []
}
```

---

### Create Order

**POST** `/orders`

🔒 Authentication Required

Request Body:

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

Response:

```json
{
  "message": "Order Stored"
}
```

---

### Get Single Order

**GET** `/orders/:orderId`

🔒 Authentication Required

Response:

```json
{
  "order": {
    "_id": "ORDER_ID",
    "product": "PRODUCT_ID",
    "quantity": 2
  }
}
```

---

### Delete Order

**DELETE** `/orders/:orderId`

🔒 Authentication Required

Response:

```json
{
  "message": "Order deleted"
}
```

---

## ❌ Error Responses

### Authentication Failed

```json
{
  "message": "Auth failed"
}
```

### Email Already Exists

```json
{
  "message": "Mail exists"
}
```

### Product Not Found

```json
{
  "message": "Product not found"
}
```

### Resource Not Found

```json
{
  "error": {
    "message": "Not found"
  }
}
```

---

## 📤 File Upload Configuration

* Storage: Local Upload Directory (`/upload`)
* Supported Formats:

  * JPEG
  * PNG
* Maximum File Size:

  * 5 MB

---

## 🔮 Future Improvements

* Product Categories
* Product Search & Filtering
* Pagination
* User Roles (Admin/User)
* Order History
* Swagger Documentation
* Unit & Integration Testing
* Docker Support
* Cloud Deployment

---

---

## 📜 License

ISC License
