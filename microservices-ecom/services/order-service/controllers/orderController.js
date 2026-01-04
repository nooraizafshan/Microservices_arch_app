const Order = require('../models/Order');
const axios = require('axios');

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';

// Create order
exports.createOrder = async (req, res) => {
  try {
    const { userId, items, address, amount, paymentMethod } = req.body;

    if (!userId || !items || !address || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Fetch product details from Product Service for denormalization
    const orderItems = await Promise.all(
      items.map(async (item) => {
        try {
          const productResponse = await axios.get(`${PRODUCT_SERVICE_URL}/api/products/${item.product}`);
          const product = productResponse.data;
          return {
            product: item.product,
            quantity: item.quantity,
            productName: product.name,
            productPrice: product.offerPrice || product.price
          };
        } catch (error) {
          console.error(`Error fetching product ${item.product}:`, error.message);
          return {
            product: item.product,
            quantity: item.quantity,
            productName: 'Unknown Product',
            productPrice: 0
          };
        }
      })
    );

    const order = new Order({
      userId,
      items: orderItems,
      address,
      amount,
      paymentMethod: paymentMethod || 'Direct',
      status: 'Pending'
    });

    await order.save();
    res.status(201).json({ success: true, message: 'Order placed successfully', order });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Error creating order', message: error.message });
  }
};

// Get orders by userId
exports.getOrdersByUserId = async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching orders', message: error.message });
  }
};

// Get all orders (for admin/seller)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching orders', message: error.message });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ success: true, message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ error: 'Error updating order', message: error.message });
  }
};

