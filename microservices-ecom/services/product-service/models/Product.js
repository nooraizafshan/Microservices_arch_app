const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  offerPrice: { type: Number, default: 0 },
  category: { type: String, required: true },
  brand: { type: String, default: 'Generic' },
  color: { type: String, default: 'Multi' },
  stock: { type: Number, default: 0 },
  image: [String],
  imagePublicIds: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);

