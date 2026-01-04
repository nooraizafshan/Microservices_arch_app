const axios = require('axios');

const ORDER_SERVICE_URL = process.env.ORDER_SERVICE_URL || 'http://localhost:3002';
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';

// Get seller orders
exports.getSellerOrders = async (req, res) => {
  try {
    // In a real scenario, filter orders by seller ID
    // For now, return all orders
    const response = await axios.get(`${ORDER_SERVICE_URL}/api/orders`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching orders', message: error.message });
  }
};

// Get seller products
exports.getSellerProducts = async (req, res) => {
  try {
    // In a real scenario, filter products by seller ID
    // For now, return all products
    const response = await axios.get(`${PRODUCT_SERVICE_URL}/api/products`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching products', message: error.message });
  }
};

// Create product
exports.createProduct = async (req, res) => {
  try {
    const response = await axios.post(`${PRODUCT_SERVICE_URL}/api/products`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error creating product', message: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const response = await axios.put(`${PRODUCT_SERVICE_URL}/api/products/${req.params.id}`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error updating product', message: error.message });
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

// Get seller dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const ordersResponse = await axios.get(`${ORDER_SERVICE_URL}/api/orders`);
    const orders = ordersResponse.data.orders || [];

    const productsResponse = await axios.get(`${PRODUCT_SERVICE_URL}/api/products`);
    const products = productsResponse.data || [];

    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const totalProducts = products.length;
    const totalRevenue = orders
      .filter(o => o.status === 'Completed')
      .reduce((sum, o) => sum + (o.amount || 0), 0);

    res.json({
      success: true,
      stats: {
        totalOrders,
        pendingOrders,
        totalProducts,
        totalRevenue
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching dashboard stats', message: error.message });
  }
};

