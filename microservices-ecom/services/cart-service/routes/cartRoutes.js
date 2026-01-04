const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

router.get('/:userId', cartController.getCart);
router.post('/:userId/add', cartController.addToCart);
router.put('/:userId/item/:productId', cartController.updateCartItem);
router.delete('/:userId/item/:productId', cartController.removeFromCart);
router.delete('/:userId/clear', cartController.clearCart);
router.get('/:userId/count', cartController.getCartCount);

module.exports = router;

