    const mongoose = require('mongoose');

    const ProductSchema = new mongoose.Schema({
      name: {
        type: String,
        required: true
      },
      price: {
        type: Number,
        required: true
      },
      category: {
        type: String,
        enum: ['bestproduct', 'allproducts', 'collections', 'bestseller'],
        required: true
      },
      imageUrl: {
        type: String,
        required: false
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    });

    module.exports = mongoose.model('Product', ProductSchema);
    