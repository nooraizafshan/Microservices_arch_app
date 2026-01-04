const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Service URLs
const PRODUCT_SERVICE = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';
const ORDER_SERVICE = process.env.ORDER_SERVICE_URL || 'http://localhost:3002';
const CART_SERVICE = process.env.CART_SERVICE_URL || 'http://localhost:3003';
const USER_SERVICE = process.env.USER_SERVICE_URL || 'http://localhost:3004';
const ADMIN_SERVICE = process.env.ADMIN_SERVICE_URL || 'http://localhost:3005';
const SELLER_SERVICE = process.env.SELLER_SERVICE_URL || 'http://localhost:3006';

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'api-gateway',
    services: {
      product: PRODUCT_SERVICE,
      order: ORDER_SERVICE,
      cart: CART_SERVICE,
      user: USER_SERVICE,
      admin: ADMIN_SERVICE,
      seller: SELLER_SERVICE
    }
  });
});

// Proxy middleware configuration
const proxyOptions = {
  changeOrigin: true,
  onProxyReq: (proxyReq, req, res) => {
    console.log(`[API Gateway] ${req.method} ${req.path} -> ${proxyReq.path}`);
  },
  onError: (err, req, res) => {
    console.error(`[API Gateway] Proxy error:`, err.message);
    res.status(500).json({ error: 'Service unavailable', message: err.message });
  }
};

// Route to Product Service
app.use('/api/products', createProxyMiddleware({
  target: PRODUCT_SERVICE,
  ...proxyOptions
}));

// Route to Order Service
app.use('/api/orders', createProxyMiddleware({
  target: ORDER_SERVICE,
  ...proxyOptions
}));

// Route to Cart Service
app.use('/api/cart', createProxyMiddleware({
  target: CART_SERVICE,
  ...proxyOptions
}));

// Route to User Service
app.use('/api/users', createProxyMiddleware({
  target: USER_SERVICE,
  ...proxyOptions
}));

// Route to Admin Service
app.use('/api/admin', createProxyMiddleware({
  target: ADMIN_SERVICE,
  ...proxyOptions
}));

// Route to Seller Service
app.use('/api/seller', createProxyMiddleware({
  target: SELLER_SERVICE,
  ...proxyOptions
}));

// Route to Auth endpoints (User Service)
app.use('/api/auth', createProxyMiddleware({
  target: USER_SERVICE,
  ...proxyOptions
}));

app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
  console.log(`📡 Routing requests to:`);
  console.log(`   - Product Service: ${PRODUCT_SERVICE}`);
  console.log(`   - Order Service: ${ORDER_SERVICE}`);
  console.log(`   - Cart Service: ${CART_SERVICE}`);
  console.log(`   - User Service: ${USER_SERVICE}`);
  console.log(`   - Admin Service: ${ADMIN_SERVICE}`);
  console.log(`   - Seller Service: ${SELLER_SERVICE}`);
});

