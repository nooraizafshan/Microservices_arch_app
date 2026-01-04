const axios = require('axios');

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';

// Get cart for user
exports.getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const redisClient = req.app.get('redisClient');

    const cartData = await redisClient.get(`cart:${userId}`);
    
    if (!cartData) {
      return res.json({ success: true, cart: {}, items: [] });
    }

    const cart = JSON.parse(cartData);
    
    // Fetch product details for cart items
    const items = await Promise.all(
      Object.entries(cart).map(async ([productId, quantity]) => {
        try {
          const productResponse = await axios.get(`${PRODUCT_SERVICE_URL}/api/products/${productId}`);
          return {
            product: productResponse.data,
            quantity
          };
        } catch (error) {
          console.error(`Error fetching product ${productId}:`, error.message);
          return null;
        }
      })
    );

    const validItems = items.filter(item => item !== null);

    res.json({ success: true, cart, items: validItems });
  } catch (error) {
    console.error('Error getting cart:', error);
    res.status(500).json({ error: 'Error getting cart', message: error.message });
  }
};

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const { productId, quantity = 1 } = req.body;
    const redisClient = req.app.get('redisClient');

    if (!productId) {
      return res.status(400).json({ error: 'productId is required' });
    }

    // Verify product exists
    try {
      await axios.get(`${PRODUCT_SERVICE_URL}/api/products/${productId}`);
    } catch (error) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const cartKey = `cart:${userId}`;
    const cartData = await redisClient.get(cartKey);
    const cart = cartData ? JSON.parse(cartData) : {};

    // Update quantity
    cart[productId] = (cart[productId] || 0) + quantity;

    // Remove if quantity is 0 or less
    if (cart[productId] <= 0) {
      delete cart[productId];
    }

    await redisClient.set(cartKey, JSON.stringify(cart));
    await redisClient.expire(cartKey, 86400 * 7); // Expire after 7 days

    res.json({ success: true, message: 'Item added to cart', cart });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Error adding to cart', message: error.message });
  }
};

// Update cart item quantity
exports.updateCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const { quantity } = req.body;
    const redisClient = req.app.get('redisClient');

    if (quantity === undefined) {
      return res.status(400).json({ error: 'quantity is required' });
    }

    const cartKey = `cart:${userId}`;
    const cartData = await redisClient.get(cartKey);
    const cart = cartData ? JSON.parse(cartData) : {};

    if (quantity <= 0) {
      delete cart[productId];
    } else {
      cart[productId] = quantity;
    }

    await redisClient.set(cartKey, JSON.stringify(cart));
    await redisClient.expire(cartKey, 86400 * 7);

    res.json({ success: true, message: 'Cart updated', cart });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ error: 'Error updating cart', message: error.message });
  }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const redisClient = req.app.get('redisClient');

    const cartKey = `cart:${userId}`;
    const cartData = await redisClient.get(cartKey);
    const cart = cartData ? JSON.parse(cartData) : {};

    delete cart[productId];

    await redisClient.set(cartKey, JSON.stringify(cart));
    await redisClient.expire(cartKey, 86400 * 7);

    res.json({ success: true, message: 'Item removed from cart', cart });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Error removing from cart', message: error.message });
  }
};

// Clear cart
exports.clearCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const redisClient = req.app.get('redisClient');

    const cartKey = `cart:${userId}`;
    await redisClient.del(cartKey);

    res.json({ success: true, message: 'Cart cleared' });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Error clearing cart', message: error.message });
  }
};

// Get cart count
exports.getCartCount = async (req, res) => {
  try {
    const { userId } = req.params;
    const redisClient = req.app.get('redisClient');

    const cartData = await redisClient.get(`cart:${userId}`);
    
    if (!cartData) {
      return res.json({ success: true, count: 0 });
    }

    const cart = JSON.parse(cartData);
    const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

    res.json({ success: true, count });
  } catch (error) {
    console.error('Error getting cart count:', error);
    res.status(500).json({ error: 'Error getting cart count', message: error.message });
  }
};

