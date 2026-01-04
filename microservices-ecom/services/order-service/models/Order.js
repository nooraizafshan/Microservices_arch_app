const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [
    {
      product: { type: String, required: true }, // Product ID (reference to product service)
      quantity: { type: Number, required: true },
      productName: String, // Denormalized for faster queries
      productPrice: Number
    }
  ],
  address: {
    fullName: String,
    phoneNumber: String,
    pincode: String,
    area: String,
    city: String,
    state: String
  },
  amount: { type: Number, required: true },
  paymentMethod: { type: String, default: 'Direct' },
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);

