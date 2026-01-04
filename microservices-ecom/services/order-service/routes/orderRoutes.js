const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/', orderController.createOrder);
router.get('/', (req, res) => {
  if (req.query.userId) {
    return orderController.getOrdersByUserId(req, res);
  }
  return orderController.getAllOrders(req, res);
});
router.put('/:id/status', orderController.updateOrderStatus);

module.exports = router;

