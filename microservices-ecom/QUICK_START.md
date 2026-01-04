# Quick Start Guide - Microservices E-commerce

## 🚀 Quick Start (5 Minutes)

### Option 1: Docker Compose (Easiest)

```bash
# Navigate to microservices directory
cd microservices-ecom

# Start all services
docker-compose up --build

# Access services:
# - API Gateway: http://localhost:3000
# - Product Service: http://localhost:3001
# - Order Service: http://localhost:3002
```

### Option 2: Manual Start (Development)

```bash
# Terminal 1 - Product Service
cd services/product-service
npm install
npm start  # Runs on port 3001

# Terminal 2 - Order Service
cd services/order-service
npm install
npm start  # Runs on port 3002

# Terminal 3 - API Gateway
cd api-gateway
npm install
npm start  # Runs on port 3000
```

## 📋 Prerequisites

- Node.js 18+
- Docker & Docker Compose (for Option 1)
- MongoDB (for Option 2, or use Docker)

## 🔧 Environment Setup

### Product Service
Create `services/product-service/.env`:
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/ecommerce-products
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Order Service
Create `services/order-service/.env`:
```
PORT=3002
MONGODB_URI=mongodb://localhost:27017/ecommerce-orders
PRODUCT_SERVICE_URL=http://localhost:3001
```

### API Gateway
Create `api-gateway/.env`:
```
PORT=3000
PRODUCT_SERVICE_URL=http://localhost:3001
ORDER_SERVICE_URL=http://localhost:3002
```

## 🧪 Test the Services

### Health Checks
```bash
# API Gateway
curl http://localhost:3000/health

# Product Service
curl http://localhost:3001/health

# Order Service
curl http://localhost:3002/health
```

### Test Product API
```bash
# Get all products (through API Gateway)
curl http://localhost:3000/api/products

# Create a product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "description": "Test Description",
    "price": 100,
    "offerPrice": 80,
    "category": "Test",
    "stock": 10
  }'
```

### Test Order API
```bash
# Create an order
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "items": [{"product": "product_id_here", "quantity": 2}],
    "address": {
      "fullName": "John Doe",
      "phoneNumber": "1234567890",
      "area": "Test Area",
      "city": "Test City",
      "state": "Test State",
      "pincode": "12345"
    },
    "amount": 200,
    "paymentMethod": "Direct"
  }'

# Get orders by user
curl http://localhost:3000/api/orders?userId=user123

# Get all orders
curl http://localhost:3000/api/orders
```

## 📁 Project Structure

```
microservices-ecom/
├── services/
│   ├── product-service/     ✅ Implemented
│   ├── order-service/       ✅ Implemented
│   ├── cart-service/        ⏳ To implement
│   ├── user-service/        ⏳ To implement
│   ├── admin-service/       ⏳ To implement
│   └── seller-service/       ⏳ To implement
├── api-gateway/             ✅ Implemented
├── kubernetes/              ✅ Configurations ready
├── docker-compose.yml       ✅ Ready
└── README.md               ✅ Documentation
```

## 🔄 Next Steps

1. **Implement Remaining Services**
   - Cart Service
   - User Service
   - Admin Service
   - Seller Service

2. **Update Frontend**
   - Change API endpoints to point to API Gateway
   - Update from `/api/products` to `http://localhost:3000/api/products`

3. **Deploy to Azure**
   - Follow `DEPLOYMENT_STEPS.md`
   - Build and push Docker images
   - Deploy to AKS

## 📚 Documentation

- **README.md** - Full documentation
- **DEPLOYMENT_STEPS.md** - Azure deployment guide
- **IMPLEMENTATION_STEPS.md** - Implementation roadmap
- **MICROSERVICES_ARCHITECTURE.md** - Architecture overview

## 🆘 Troubleshooting

### Services not starting?
- Check if ports 3000, 3001, 3002 are available
- Check MongoDB connection
- Check environment variables

### Docker issues?
- Make sure Docker is running
- Check `docker-compose logs`

### API Gateway not routing?
- Check service URLs in API Gateway `.env`
- Verify services are running
- Check API Gateway logs

## 💡 Tips

- Use `docker-compose logs -f <service-name>` to view logs
- Use `kubectl get pods` to check Kubernetes deployments
- Use Postman or Insomnia to test APIs
- Monitor service health endpoints regularly

