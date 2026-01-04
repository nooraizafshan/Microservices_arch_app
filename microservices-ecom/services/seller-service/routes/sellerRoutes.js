const express = require('express');
const router = express.Router();
const sellerController = require('../controllers/sellerController');
const { authenticate } = require('../middleware/auth');

// Apply authentication to all routes
router.use(authenticate);

router.get('/orders', sellerController.getSellerOrders);
router.get('/products', sellerController.getSellerProducts);
router.post('/products', sellerController.createProduct);
router.put('/products/:id', sellerController.updateProduct);
router.delete('/products/:id', sellerController.deleteProduct);
router.put('/orders/:id/status', sellerController.updateOrderStatus);
router.get('/dashboard/stats', sellerController.getDashboardStats);

module.exports = router;

