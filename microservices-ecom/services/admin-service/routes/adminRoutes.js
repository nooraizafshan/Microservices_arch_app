const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate } = require('../middleware/auth');

// Apply authentication to all routes
router.use(authenticate);

router.get('/orders', adminController.getAllOrders);
router.get('/orders/:id', adminController.getOrderById);
router.put('/orders/:id/status', adminController.updateOrderStatus);
router.get('/dashboard/stats', adminController.getDashboardStats);
router.delete('/products/:id', adminController.deleteProduct);
router.get('/users', adminController.getAllUsers);

module.exports = router;

