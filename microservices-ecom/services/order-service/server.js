const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce-orders';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Order Service: Connected to MongoDB'))
  .catch(err => console.error('❌ Order Service: MongoDB connection error:', err));

// Routes
app.use('/api/orders', orderRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'order-service' });
});

app.listen(PORT, () => {
  console.log(`🚀 Order Service running on port ${PORT}`);
});

