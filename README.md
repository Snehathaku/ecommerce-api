# 🛒 E-commerce Product Catalog API
**BCA207 - Web Development Backend Practical**

## 📁 Project Structure (MVC Pattern)
```
ecommerce-api/
├── config/
│   └── db.js               # MongoDB connection
├── controllers/
│   ├── authController.js   # Register, Login, Profile
│   └── productController.js# Full CRUD for products
├── middleware/
│   ├── auth.js             # JWT protect & adminOnly
│   └── errorHandler.js     # Logger, 404, global errors
├── models/
│   ├── User.js             # User schema
│   └── Product.js          # Product schema
├── routes/
│   ├── authRoutes.js       # /api/auth/*
│   └── productRoutes.js    # /api/products/*
├── .env.example
├── .gitignore
├── package.json
└── server.js               # Entry point
```

---

## ⚙️ Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
```bash
cp .env.example .env
# Edit .env and fill in your MongoDB URI and JWT secret
```

### 3. Run in development
```bash
npm run dev
```

### 4. Run in production
```bash
npm start
```

---

## 🔗 API Endpoints

### Auth Routes (`/api/auth`)
| Method | Endpoint             | Access  | Description        |
|--------|----------------------|---------|--------------------|
| POST   | /api/auth/register   | Public  | Register new user  |
| POST   | /api/auth/login      | Public  | Login & get token  |
| GET    | /api/auth/profile    | Private | Get user profile   |

### Product Routes (`/api/products`)
| Method | Endpoint                        | Access       | Description             |
|--------|---------------------------------|--------------|-------------------------|
| GET    | /api/products                   | Public       | Get all products        |
| GET    | /api/products/:id               | Public       | Get single product      |
| GET    | /api/products/category/:name    | Public       | Get by category         |
| POST   | /api/products                   | Admin only   | Create product          |
| PUT    | /api/products/:id               | Admin only   | Update product          |
| DELETE | /api/products/:id               | Admin only   | Delete product          |

---

## 🔍 Query Parameters (GET /api/products)
| Param      | Example                    | Description              |
|------------|----------------------------|--------------------------|
| category   | ?category=Electronics      | Filter by category       |
| minPrice   | ?minPrice=100              | Filter min price         |
| maxPrice   | ?maxPrice=500              | Filter max price         |
| sort       | ?sort=price_asc            | Sort (price_asc/desc, newest) |
| search     | ?search=phone              | Search by name           |

---

## 📬 Sample Requests & Responses

### Register
**POST** `/api/auth/register`
```json
// Request Body
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "password": "123456",
  "role": "admin"
}

// Response 201
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6...",
  "user": { "id": "...", "name": "Rahul Sharma", "email": "rahul@example.com", "role": "admin" }
}
```

### Create Product (Admin)
**POST** `/api/products`  
Header: `Authorization: Bearer <token>`
```json
// Request Body
{
  "name": "Samsung Galaxy S24",
  "description": "Latest flagship smartphone with AI features",
  "price": 79999,
  "category": "Electronics",
  "stock": 50,
  "brand": "Samsung"
}

// Response 201
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "664abc123...",
    "name": "Samsung Galaxy S24",
    "price": 79999,
    "category": "Electronics",
    "stock": 50,
    ...
  }
}
```

---

## 🔐 Authentication Flow
1. Register or Login → receive JWT token
2. Include token in headers: `Authorization: Bearer <token>`
3. Protected routes verify token via `protect` middleware
4. Admin routes additionally check `role === "admin"`

---

## ☁️ Deployment on Render
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set environment variables in Render dashboard
5. Build command: `npm install`
6. Start command: `node server.js`
