const express = require('express');
const cors = require('cors');
const redis = require('redis');
require('dotenv').config();

const cartRoutes = require('./routes/cartRoutes');

const app = express();
const PORT = process.env.PORT || 3003;

// Redis connection
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const redisClient = redis.createClient({ url: REDIS_URL });

redisClient.on('error', (err) => console.error('❌ Redis Client Error:', err));
redisClient.on('connect', () => console.log('✅ Cart Service: Connected to Redis'));

redisClient.connect().catch(console.error);

// Make redis client available to routes
app.set('redisClient', redisClient);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/cart', cartRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'cart-service' });
});

app.listen(PORT, () => {
  console.log(`🚀 Cart Service running on port ${PORT}`);
});

