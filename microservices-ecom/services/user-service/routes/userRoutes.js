const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate } = require('../controllers/authController');

router.get('/:id', authenticate, userController.getUserById);
router.get('/email/:email', authenticate, userController.getUserByEmail);
router.post('/', userController.createUser);
router.put('/:id', authenticate, userController.updateUser);
router.post('/:userId/addresses', authenticate, userController.addAddress);
router.get('/:userId/addresses', authenticate, userController.getAddresses);

module.exports = router;

