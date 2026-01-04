const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const sellerRoutes = require('./routes/sellerRoutes');

const app = express();
const PORT = process.env.PORT || 3006;

// Seller credentials
const SELLER_USERNAME = process.env.SELLER_USERNAME || 'seller';
const SELLER_PASSWORD = process.env.SELLER_PASSWORD || 'seller123';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/seller', sellerRoutes);

// Seller login endpoint
app.post('/api/seller/login', (req, res) => {
  const { username, password } = req.body;

  if (username === SELLER_USERNAME && password === SELLER_PASSWORD) {
    const token = jwt.sign(
      { username, role: 'seller' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { username, role: 'seller' }
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'seller-service' });
});

app.listen(PORT, () => {
  console.log(`🚀 Seller Service running on port ${PORT}`);
});

