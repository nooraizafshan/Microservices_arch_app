# Frontend Integration Guide

This guide explains how to integrate your Next.js frontend with the microservices API Gateway.

## Overview

Instead of calling Next.js API routes directly, the frontend will call the API Gateway which routes requests to the appropriate microservices.

## Setup

### 1. Environment Variables

Create `.env.local` in your frontend root:

```env
NEXT_PUBLIC_API_GATEWAY_URL=http://localhost:3000
# For production:
# NEXT_PUBLIC_API_GATEWAY_URL=https://api.yourdomain.com
```

### 2. Update API Calls

Replace all direct API calls with API Gateway calls:

#### Before (Monolith):
```javascript
// app/api/products/route.js
const products = await fetch('/api/products');
```

#### After (Microservices):
```javascript
// In your components or API routes
const API_GATEWAY = process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:3000';

const products = await fetch(`${API_GATEWAY}/api/products`);
```

## API Endpoints

### Products
```javascript
// Get all products
GET ${API_GATEWAY}/api/products

// Get product by ID
GET ${API_GATEWAY}/api/products/:id

// Create product (requires auth)
POST ${API_GATEWAY}/api/products
Body: { name, description, price, offerPrice, category, ... }

// Update product
PUT ${API_GATEWAY}/api/products/:id

// Delete product
DELETE ${API_GATEWAY}/api/products/:id
```

### Orders
```javascript
// Create order
POST ${API_GATEWAY}/api/orders
Body: { userId, items, address, amount, paymentMethod }

// Get user orders
GET ${API_GATEWAY}/api/orders?userId=user123

// Get all orders (admin)
GET ${API_GATEWAY}/api/orders

// Update order status
PUT ${API_GATEWAY}/api/orders/:id/status
Body: { status }
```

### Cart
```javascript
// Get cart
GET ${API_GATEWAY}/api/cart/:userId

// Add to cart
POST ${API_GATEWAY}/api/cart/:userId/add
Body: { productId, quantity }

// Update cart item
PUT ${API_GATEWAY}/api/cart/:userId/item/:productId
Body: { quantity }

// Remove from cart
DELETE ${API_GATEWAY}/api/cart/:userId/item/:productId

// Clear cart
DELETE ${API_GATEWAY}/api/cart/:userId/clear

// Get cart count
GET ${API_GATEWAY}/api/cart/:userId/count
```

### Authentication
```javascript
// Register
POST ${API_GATEWAY}/api/auth/register
Body: { email, password, fullName, phoneNumber }

// Login
POST ${API_GATEWAY}/api/auth/login
Body: { email, password }

// Verify token
GET ${API_GATEWAY}/api/auth/verify
Headers: { Authorization: 'Bearer <token>' }
```

### Admin
```javascript
// Admin login
POST ${API_GATEWAY}/api/admin/login
Body: { username, password }

// Get all orders
GET ${API_GATEWAY}/api/admin/orders
Headers: { Authorization: 'Bearer <token>' }

// Get dashboard stats
GET ${API_GATEWAY}/api/admin/dashboard/stats
Headers: { Authorization: 'Bearer <token>' }
```

### Seller
```javascript
// Seller login
POST ${API_GATEWAY}/api/seller/login
Body: { username, password }

// Get seller orders
GET ${API_GATEWAY}/api/seller/orders
Headers: { Authorization: 'Bearer <token>' }

// Get seller products
GET ${API_GATEWAY}/api/seller/products
Headers: { Authorization: 'Bearer <token>' }
```

## Example Integration

### Update AppContext.jsx

```javascript
// context/AppContext.jsx
const API_GATEWAY = process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:3000';

const fetchProductData = async () => {
  try {
    const res = await fetch(`${API_GATEWAY}/api/products`);
    const data = await res.json();
    setProducts(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

const addToCart = async (userId, productId, quantity = 1) => {
  try {
    const res = await fetch(`${API_GATEWAY}/api/cart/${userId}/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity })
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error adding to cart:', error);
  }
};
```

### Update Order Placement

```javascript
// app/add-address/page.jsx
const API_GATEWAY = process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:3000';

const onSubmitHandler = async (e) => {
  e.preventDefault();
  
  const orderData = {
    userId: user.id,
    items: itemsArray.map(item => ({
      product: item.product._id,
      quantity: item.quantity
    })),
    address,
    amount: totalAmount,
    paymentMethod: 'Direct',
    status: 'Pending'
  };

  const res = await fetch(`${API_GATEWAY}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  });

  const data = await res.json();
  if (data.success) {
    // Clear cart
    await fetch(`${API_GATEWAY}/api/cart/${user.id}/clear`, {
      method: 'DELETE'
    });
    router.push('/order-placed');
  }
};
```

## Authentication

### Store JWT Token

```javascript
// After login
const response = await fetch(`${API_GATEWAY}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});

const data = await response.json();
if (data.success) {
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
}
```

### Use Token in Requests

```javascript
const token = localStorage.getItem('token');

const response = await fetch(`${API_GATEWAY}/api/admin/orders`, {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

## Error Handling

```javascript
const fetchWithErrorHandling = async (url, options = {}) => {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Request failed');
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```

## CORS Configuration

The API Gateway and all services have CORS enabled. If you encounter CORS issues:

1. Check that `NEXT_PUBLIC_API_GATEWAY_URL` is set correctly
2. Ensure the API Gateway is running
3. Check browser console for specific CORS errors

## Testing

### Test API Gateway Connection

```javascript
// Test health endpoint
const testConnection = async () => {
  try {
    const res = await fetch(`${API_GATEWAY}/health`);
    const data = await res.json();
    console.log('API Gateway Status:', data);
  } catch (error) {
    console.error('Cannot connect to API Gateway:', error);
  }
};
```

## Migration Checklist

- [ ] Update environment variables
- [ ] Replace all `/api/*` calls with `${API_GATEWAY}/api/*`
- [ ] Update authentication to use JWT tokens
- [ ] Update cart operations to use Cart Service
- [ ] Update order placement to use Order Service
- [ ] Test all functionality
- [ ] Update error handling
- [ ] Test in production environment

## Notes

- The API Gateway handles routing automatically
- All services are accessible through the gateway
- Authentication tokens should be stored securely
- Consider implementing token refresh logic
- Add retry logic for failed requests
- Implement request caching where appropriate

