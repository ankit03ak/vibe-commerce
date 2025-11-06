const express = require('express');
const router = express.Router();
const { checkout, getOrderById } = require('../controllers/orderController');

router.post('/checkout', checkout);
router.get('/:orderId', getOrderById);

module.exports = router;