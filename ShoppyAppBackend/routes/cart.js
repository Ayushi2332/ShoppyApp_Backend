const express = require('express');
const { 
  getCart, addToCart, updateCartItem, removeFromCart 
  
} = require('../controllers/cartController');

const router = express.Router();

// GET /api/products - Get all products
router.get('/carts', getCart);

router.post('/carts', addToCart);

router.post('/carts/:id', updateCartItem);

router.delete('/carts/:id', removeFromCart);

module.exports = router;