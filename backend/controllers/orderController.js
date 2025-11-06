const Order = require('../models/Order');
const Cart = require('../models/Cart');

// @desc    Process checkout
// @route   POST /api/checkout
// @access  Public
exports.checkout = async (req, res, next) => {
  try {
    const { cartItems, customerInfo, userId = 'guest' } = req.body;
    
    // Validation
    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }
    
    if (!customerInfo || !customerInfo.name || !customerInfo.email) {
      return res.status(400).json({
        success: false,
        message: 'Customer name and email are required'
      });
    }
    
    // Calculate total
    const total = cartItems.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
    
    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    // Create order
    const order = await Order.create({
      orderId,
      userId,
      customerInfo,
      items: cartItems,
      total,
      status: 'completed'
    });
    
    // Clear cart
    await Cart.findOneAndUpdate(
      { userId },
      { items: [], total: 0 },
      { new: true }
    );
    
    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      receipt: {
        orderId: order.orderId,
        total: order.total,
        timestamp: order.createdAt,
        items: order.items,
        customerInfo: order.customerInfo
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:orderId
// @access  Public
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    
    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    next(error);
  }
};