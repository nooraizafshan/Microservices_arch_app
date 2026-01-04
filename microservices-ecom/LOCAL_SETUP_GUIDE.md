# 🚀 Local Setup & Testing Guide

Complete guide to run and test the microservices e-commerce project locally.

## 📋 Prerequisites

Before starting, ensure you have:

- ✅ **Docker Desktop** installed and running
- ✅ **Node.js 18+** installed (for manual setup)
- ✅ **Git** installed
- ✅ **Postman** or **curl** (for API testing)

## 🎯 Quick Start (Recommended - Docker Compose)

This is the easiest way to run everything with a single command.

### Step 1: Navigate to Project Directory

```bash
cd microservices-ecom
```

### Step 2: Start All Services

```bash
docker-compose up --build
```

This will start:
- ✅ 3 MongoDB instances (for Products, Orders, Users)
- ✅ Redis (for Cart Service)
- ✅ Product Service (Port 3001)
- ✅ Order Service (Port 3002)
- ✅ Cart Service (Port 3003)
- ✅ User Service (Port 3004)
- ✅ Admin Service (Port 3005)
- ✅ Seller Service (Port 3006)
- ✅ API Gateway (Port 3000)
- ✅ Frontend (Port 8080)

**Note:** First time build may take 5-10 minutes.

### Step 3: Verify Services are Running

Open a new terminal and check:

```bash
# Check all containers are running
docker-compose ps

# Check logs
docker-compose logs -f
```

### Step 4: Access the Application

- **Frontend:** http://localhost:8080
- **API Gateway:** http://localhost:3000
- **API Gateway Health:** http://localhost:3000/health

---

## 🔧 Manual Setup (For Development)

If you prefer to run services individually for debugging:

### Step 1: Start Databases

**Option A: Using Docker (Recommended)**
```bash
# Start MongoDB and Redis
docker run -d -p 27017:27017 --name mongodb-products mongo:7
docker run -d -p 27018:27017 --name mongodb-orders mongo:7
docker run -d -p 27019:27017 --name mongodb-users mongo:7
docker run -d -p 6379:6379 --name redis redis:7-alpine
```

**Option B: Local Installation**
- Install MongoDB locally
- Install Redis locally

### Step 2: Start Services (Open Multiple Terminals)

**Terminal 1 - Product Service:**
```bash
cd microservices-ecom/services/product-service
npm install
# Create .env file (see below)
npm start
```

**Terminal 2 - Order Service:**
```bash
cd microservices-ecom/services/order-service
npm install
# Create .env file (see below)
npm start
```

**Terminal 3 - Cart Service:**
```bash
cd microservices-ecom/services/cart-service
npm install
# Create .env file (see below)
npm start
```

**Terminal 4 - User Service:**
```bash
cd microservices-ecom/services/user-service
npm install
# Create .env file (see below)
npm start
```

**Terminal 5 - Admin Service:**
```bash
cd microservices-ecom/services/admin-service
npm install
# Create .env file (see below)
npm start
```

**Terminal 6 - Seller Service:**
```bash
cd microservices-ecom/services/seller-service
npm install
# Create .env file (see below)
npm start
```

**Terminal 7 - API Gateway:**
```bash
cd microservices-ecom/api-gateway
npm install
# Create .env file (see below)
npm start
```

**Terminal 8 - Frontend:**
```bash
cd microservices-ecom/frontend
npm install
# Create .env.local file (see below)
npm run dev
```

### Step 3: Create Environment Files

**Product Service** (`services/product-service/.env`):
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/ecommerce-products
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Order Service** (`services/order-service/.env`):
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27018/ecommerce-orders
PRODUCT_SERVICE_URL=http://localhost:3001
```

**Cart Service** (`services/cart-service/.env`):
```env
PORT=3003
REDIS_URL=redis://localhost:6379
PRODUCT_SERVICE_URL=http://localhost:3001
```

**User Service** (`services/user-service/.env`):
```env
PORT=3004
MONGODB_URI=mongodb://localhost:27019/ecommerce-users
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
```

**Admin Service** (`services/admin-service/.env`):
```env
PORT=3005
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
JWT_SECRET=your-secret-key-change-in-production
ORDER_SERVICE_URL=http://localhost:3002
PRODUCT_SERVICE_URL=http://localhost:3001
USER_SERVICE_URL=http://localhost:3004
```

**Seller Service** (`services/seller-service/.env`):
```env
PORT=3006
SELLER_USERNAME=seller
SELLER_PASSWORD=seller123
JWT_SECRET=your-secret-key-change-in-production
ORDER_SERVICE_URL=http://localhost:3002
PRODUCT_SERVICE_URL=http://localhost:3001
```

**API Gateway** (`api-gateway/.env`):
```env
PORT=3000
PRODUCT_SERVICE_URL=http://localhost:3001
ORDER_SERVICE_URL=http://localhost:3002
CART_SERVICE_URL=http://localhost:3003
USER_SERVICE_URL=http://localhost:3004
ADMIN_SERVICE_URL=http://localhost:3005
SELLER_SERVICE_URL=http://localhost:3006
```

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_GATEWAY_URL=http://localhost:3000
NEXT_PUBLIC_CURRENCY=₹
```

---

## 🧪 Testing the Services

### 1. Health Checks

Test if all services are running:

```bash
# API Gateway
curl http://localhost:3000/health

# Product Service
curl http://localhost:3001/health

# Order Service
curl http://localhost:3002/health

# Cart Service
curl http://localhost:3003/health

# User Service
curl http://localhost:3004/health

# Admin Service
curl http://localhost:3005/health

# Seller Service
curl http://localhost:3006/health
```

Expected response:
```json
{
  "status": "OK",
  "service": "service-name"
}
```

### 2. Test Product Service

```bash
# Get all products
curl http://localhost:3000/api/products

# Create a product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Handmade Pottery Vase",
    "description": "Beautiful handcrafted ceramic vase",
    "price": 1500,
    "offerPrice": 1200,
    "category": "Pottery",
    "stock": 10,
    "image": ["https://example.com/vase.jpg"]
  }'

# Get product by ID (replace with actual ID)
curl http://localhost:3000/api/products/PRODUCT_ID
```

### 3. Test User Authentication

```bash
# Register a new user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "fullName": "Test User",
    "phoneNumber": "1234567890"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Save the token from response for next requests
# TOKEN="your-token-here"

# Verify token
curl http://localhost:3000/api/auth/verify \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Test Cart Service

```bash
# Add to cart (replace USER_ID and PRODUCT_ID)
curl -X POST http://localhost:3000/api/cart/USER_ID/add \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PRODUCT_ID",
    "quantity": 2
  }'

# Get cart
curl http://localhost:3000/api/cart/USER_ID

# Get cart count
curl http://localhost:3000/api/cart/USER_ID/count

# Update cart item
curl -X PUT http://localhost:3000/api/cart/USER_ID/item/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 3
  }'

# Remove from cart
curl -X DELETE http://localhost:3000/api/cart/USER_ID/item/PRODUCT_ID

# Clear cart
curl -X DELETE http://localhost:3000/api/cart/USER_ID/clear
```

### 5. Test Order Service

```bash
# Create an order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID",
    "items": [
      {
        "product": "PRODUCT_ID",
        "quantity": 2
      }
    ],
    "address": {
      "fullName": "John Doe",
      "phoneNumber": "1234567890",
      "area": "Downtown",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    },
    "amount": 2400,
    "paymentMethod": "Direct",
    "status": "Pending"
  }'

# Get user orders
curl http://localhost:3000/api/orders?userId=USER_ID

# Get all orders (admin)
curl http://localhost:3000/api/orders \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Update order status
curl -X PUT http://localhost:3000/api/orders/ORDER_ID/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "status": "Delivered"
  }'
```

### 6. Test Admin Service

```bash
# Admin login
curl -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'

# Save admin token
# ADMIN_TOKEN="admin-token-here"

# Get all orders
curl http://localhost:3000/api/admin/orders \
  -H "Authorization: Bearer $ADMIN_TOKEN"

# Get dashboard stats
curl http://localhost:3000/api/admin/dashboard/stats \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

### 7. Test Seller Service

```bash
# Seller login
curl -X POST http://localhost:3000/api/seller/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "seller",
    "password": "seller123"
  }'

# Save seller token
# SELLER_TOKEN="seller-token-here"

# Get seller orders
curl http://localhost:3000/api/seller/orders \
  -H "Authorization: Bearer $SELLER_TOKEN"

# Get seller products
curl http://localhost:3000/api/seller/products \
  -H "Authorization: Bearer $SELLER_TOKEN"
```

---

## 🌐 Frontend Testing

### Step 1: Access Frontend

Open browser: **http://localhost:8080** (Docker) or **http://localhost:3001** (Manual)

### Step 2: Test User Flow

1. **Register/Login:**
   - Click "Account" → "Register"
   - Create account
   - Login with credentials

2. **Browse Products:**
   - View home page products
   - Click "Shop" to see all products
   - Click on a product to view details

3. **Shopping Cart:**
   - Add products to cart
   - View cart
   - Update quantities
   - Remove items

4. **Checkout:**
   - Proceed to checkout
   - Enter shipping address
   - Place order

5. **Order History:**
   - View "My Orders"
   - Check order status

### Step 3: Test Admin Flow

1. Navigate to: **http://localhost:8080/admin/login**
2. Login with: `admin` / `admin123`
3. View dashboard statistics
4. View all orders

### Step 4: Test Seller Flow

1. Navigate to: **http://localhost:8080/seller/login**
2. Login with: `seller` / `seller123`
3. View seller dashboard
4. View seller orders and products

---

## 🔍 Troubleshooting

### Issue: Port Already in Use

**Solution:**
```bash
# Find process using port
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000

# Kill process
# Windows
taskkill /PID <PID> /F

# Mac/Linux
kill -9 <PID>
```

### Issue: Docker Containers Not Starting

**Solution:**
```bash
# Check Docker is running
docker ps

# View logs
docker-compose logs

# Restart containers
docker-compose restart

# Rebuild containers
docker-compose up --build --force-recreate
```

### Issue: MongoDB Connection Failed

**Solution:**
```bash
# Check MongoDB is running
docker ps | grep mongo

# Check MongoDB logs
docker logs mongodb-products

# Restart MongoDB
docker restart mongodb-products
```

### Issue: Redis Connection Failed

**Solution:**
```bash
# Check Redis is running
docker ps | grep redis

# Test Redis connection
docker exec -it redis redis-cli ping
# Should return: PONG
```

### Issue: API Gateway Not Routing

**Solution:**
1. Check service URLs in `api-gateway/.env`
2. Verify all services are running
3. Check API Gateway logs: `docker-compose logs api-gateway`

### Issue: Frontend Can't Connect to API

**Solution:**
1. Check `NEXT_PUBLIC_API_GATEWAY_URL` in `frontend/.env.local`
2. Verify API Gateway is running on port 3000
3. Check browser console for CORS errors
4. Test API Gateway health: `curl http://localhost:3000/health`

### Issue: Authentication Not Working

**Solution:**
1. Check JWT_SECRET is set in User/Admin/Seller services
2. Verify tokens are being stored in localStorage
3. Check token expiration
4. Try logging out and logging back in

---

## 📊 Service Ports Reference

| Service | Port | URL |
|---------|------|-----|
| Frontend | 8080 | http://localhost:8080 |
| API Gateway | 3000 | http://localhost:3000 |
| Product Service | 3001 | http://localhost:3001 |
| Order Service | 3002 | http://localhost:3002 |
| Cart Service | 3003 | http://localhost:3003 |
| User Service | 3004 | http://localhost:3004 |
| Admin Service | 3005 | http://localhost:3005 |
| Seller Service | 3006 | http://localhost:3006 |
| MongoDB Products | 27017 | mongodb://localhost:27017 |
| MongoDB Orders | 27018 | mongodb://localhost:27018 |
| MongoDB Users | 27019 | mongodb://localhost:27019 |
| Redis | 6379 | redis://localhost:6379 |

---

## ✅ Testing Checklist

- [ ] All services start successfully
- [ ] Health checks return OK
- [ ] Can create products
- [ ] Can register/login users
- [ ] Can add items to cart
- [ ] Can place orders
- [ ] Can view order history
- [ ] Admin can login and view dashboard
- [ ] Seller can login and view dashboard
- [ ] Frontend loads correctly
- [ ] Frontend can communicate with API Gateway

---

## 🎉 Success!

If all tests pass, your microservices e-commerce application is running successfully!

**Next Steps:**
- Explore the frontend at http://localhost:8080
- Test all features
- Check service logs for any issues
- Start developing new features!

---

## 📚 Additional Resources

- **API Documentation:** See `FRONTEND_INTEGRATION.md`
- **Architecture:** See `MICROSERVICES_ARCHITECTURE.md`
- **Deployment:** See `DEPLOYMENT_STEPS.md`


