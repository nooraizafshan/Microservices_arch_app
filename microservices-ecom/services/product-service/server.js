const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce-products';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Product Service: Connected to MongoDB'))
  .catch(err => console.error('❌ Product Service: MongoDB connection error:', err));

// Routes
app.use('/api/products', productRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'product-service' });
});

app.listen(PORT, () => {
  console.log(`🚀 Product Service running on port ${PORT}`);
});

