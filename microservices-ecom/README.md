# E-commerce Microservices Architecture

This is the microservices version of the e-commerce application, designed for deployment on Azure Kubernetes Service (AKS).

## Architecture Overview

```
┌─────────────┐
│   Frontend  │ (Next.js)
│  (Port 3000)│
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ API Gateway │ (Port 3000)
└──────┬──────┘
       │
       ├──► Product Service (Port 3001)
       ├──► Order Service (Port 3002)
       ├──► Cart Service (Port 3003)
       ├──► User Service (Port 3004)
       ├──► Admin Service (Port 3005)
       └──► Seller Service (Port 3006)
```

## Services

1. **Product Service** ✅ - Handles product CRUD operations
2. **Order Service** ✅ - Manages order creation and tracking
3. **Cart Service** ✅ - Shopping cart operations (Redis-based)
4. **User Service** ✅ - User authentication and management
5. **Admin Service** ✅ - Admin operations
6. **Seller Service** ✅ - Seller operations
7. **API Gateway** ✅ - Routes requests to appropriate services

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+
- MongoDB (or use Docker containers)

### Local Development

1. **Start all services with Docker Compose:**
   ```bash
   cd microservices-ecom
   docker-compose up --build
   ```

2. **Or run services individually:**
   ```bash
   # Terminal 1 - Product Service
   cd services/product-service
   npm install
   npm start

   # Terminal 2 - Order Service
   cd services/order-service
   npm install
   npm start

   # Terminal 3 - API Gateway
   cd api-gateway
   npm install
   npm start
   ```

3. **Access the API Gateway:**
   - API Gateway: http://localhost:3000
   - Product Service: http://localhost:3001
   - Order Service: http://localhost:3002

### Environment Variables

Create `.env` files in each service directory:

**Product Service (.env):**
```
PORT=3001
MONGODB_URI=mongodb://localhost:27017/ecommerce-products
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Order Service (.env):**
```
PORT=3002
MONGODB_URI=mongodb://localhost:27017/ecommerce-orders
PRODUCT_SERVICE_URL=http://localhost:3001
```

**API Gateway (.env):**
```
PORT=3000
PRODUCT_SERVICE_URL=http://localhost:3001
ORDER_SERVICE_URL=http://localhost:3002
CART_SERVICE_URL=http://localhost:3003
USER_SERVICE_URL=http://localhost:3004
ADMIN_SERVICE_URL=http://localhost:3005
SELLER_SERVICE_URL=http://localhost:3006
```

## API Endpoints

### Through API Gateway (http://localhost:3000)

**Products:**
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

**Orders:**
- `POST /api/orders` - Create order
- `GET /api/orders?userId=xxx` - Get orders by user
- `GET /api/orders` - Get all orders (admin)
- `PUT /api/orders/:id/status` - Update order status

**Cart:**
- `GET /api/cart/:userId` - Get cart
- `POST /api/cart/:userId/add` - Add to cart
- `PUT /api/cart/:userId/item/:productId` - Update cart item
- `DELETE /api/cart/:userId/item/:productId` - Remove from cart
- `DELETE /api/cart/:userId/clear` - Clear cart
- `GET /api/cart/:userId/count` - Get cart count

**Authentication:**
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

**Admin:**
- `POST /api/admin/login` - Admin login
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/dashboard/stats` - Get dashboard stats

**Seller:**
- `POST /api/seller/login` - Seller login
- `GET /api/seller/orders` - Get seller orders
- `GET /api/seller/products` - Get seller products

## Deployment to Azure Kubernetes Service (AKS)

### Step 1: Build and Push Docker Images

```bash
# Login to Azure Container Registry
az acr login --name <your-registry-name>

# Build and push images
docker build -t <your-registry-name>.azurecr.io/product-service:latest ./services/product-service
docker push <your-registry-name>.azurecr.io/product-service:latest

docker build -t <your-registry-name>.azurecr.io/order-service:latest ./services/order-service
docker push <your-registry-name>.azurecr.io/order-service:latest

docker build -t <your-registry-name>.azurecr.io/api-gateway:latest ./api-gateway
docker push <your-registry-name>.azurecr.io/api-gateway:latest
```

### Step 2: Deploy to AKS

```bash
# Apply Kubernetes configurations
kubectl apply -f kubernetes/
```

### Step 3: Access Services

```bash
# Get service URLs
kubectl get services
```

## Comparison: Monolith vs Microservices

### Monolith (Current)
- ✅ Simple deployment
- ✅ Easier development
- ✅ Single database connection
- ❌ Harder to scale individual components
- ❌ Single point of failure

### Microservices (This Version)
- ✅ Independent scaling
- ✅ Technology diversity
- ✅ Fault isolation
- ✅ Team autonomy
- ❌ More complex deployment
- ❌ Network latency
- ❌ Distributed transactions

## Testing

### Health Checks
```bash
curl http://localhost:3000/health
curl http://localhost:3001/health
curl http://localhost:3002/health
```

### Test Product Service
```bash
# Get all products
curl http://localhost:3000/api/products

# Create product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","description":"Test","price":100,"category":"Test"}'
```

## Next Steps

1. Implement remaining services (Cart, User, Admin, Seller)
2. Add authentication middleware to API Gateway
3. Implement service discovery
4. Add monitoring and logging (e.g., Prometheus, Grafana)
5. Implement circuit breakers for resilience
6. Add message queue for async communication (optional)

## Notes

- This is a simplified microservices implementation
- For production, consider:
  - Service mesh (Istio, Linkerd)
  - Distributed tracing (Jaeger, Zipkin)
  - Centralized logging (ELK Stack)
  - API rate limiting
  - Caching layer (Redis)
  - Load balancing

