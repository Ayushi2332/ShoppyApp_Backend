const express = require('express');
const { 
  getProducts, 
  getProductById, 
  addProduct, 
  deleteProductById 
} = require('../controllers/productController');

const router = express.Router();

// GET /api/products - Get all products
router.get('/products', getProducts);

// GET /api/products/:id - Get single product by ID
router.get('/products/:id', getProductById);

// POST /api/products - Create a new product
router.post('/products', addProduct);

// DELETE /api/products/:id - Delete a product by ID
router.delete('/products/:id', deleteProductById);

module.exports = router;