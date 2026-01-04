const axios = require('axios');

const ORDER_SERVICE_URL = process.env.ORDER_SERVICE_URL || 'http://localhost:3002';
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:3004';

// Get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const response = await axios.get(`${ORDER_SERVICE_URL}/api/orders`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching orders', message: error.message });
  }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
  try {
    const response = await axios.get(`${ORDER_SERVICE_URL}/api/orders/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching order', message: error.message });
  }
};

// Update order status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const response = await axios.put(`${ORDER_SERVICE_URL}/api/orders/${req.params.id}/status`, { status });
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error updating order status', message: error.message });
  }
};

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    // Fetch orders
    const ordersResponse = await axios.get(`${ORDER_SERVICE_URL}/api/orders`);
    const orders = ordersResponse.data.orders || [];

    // Fetch products
    const productsResponse = await axios.get(`${PRODUCT_SERVICE_URL}/api/products`);
    const products = productsResponse.data || [];

    // Calculate stats
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const completedOrders = orders.filter(o => o.status === 'Completed').length;
    const totalRevenue = orders
      .filter(o => o.status === 'Completed')
      .reduce((sum, o) => sum + (o.amount || 0), 0);
    const totalProducts = products.length;

    res.json({
      success: true,
      stats: {
        totalOrders,
        pendingOrders,
        completedOrders,
        totalRevenue,
        totalProducts
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dashboard stats', message: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const response = await axios.delete(`${PRODUCT_SERVICE_URL}/api/products/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error deleting product', message: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    // This would require a getAllUsers endpoint in user service
    // For now, return a placeholder
    res.json({ success: true, message: 'User list endpoint - to be implemented in user service' });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching users', message: error.message });
  }
};

