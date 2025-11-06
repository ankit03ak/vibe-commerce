const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userId: {
    type: String,
    default: 'guest'
  },
  items: [{
    productId: {
      type: String,
      required: true
    },
    name: String,
    price: Number,
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1']
    },
    image: String
  }],
  total: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Method to calculate total
cartSchema.methods.calculateTotal = function() {
  this.total = this.items.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);
  return this.total;
};

module.exports = mongoose.model('Cart', cartSchema);