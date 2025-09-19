const Cart = require('../Models/Cart');
const Product = require('../Models/Product');

const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name price imageUrl');
    
    if (!cart) {
      return res.json({
        success: true,
        data: { items: [], total: 0 }
      });
    }
    
    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error while fetching cart'
    });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    if (product.stockQuantity < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }
    
    let cart = await Cart.findOne({ user: req.user._id });
    
    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        items: [],
        total: 0
      });
    }
    
    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );
    
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }
    
    cart.total = cart.items.reduce((total, item) => {
      return total + (item.quantity * product.price);
    }, 0);
    
    await cart.save();
    await cart.populate('items.product', 'name price imageUrl');
    
    res.status(201).json({
      success: true,
      data: cart
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error while adding to cart'
    });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { id } = req.params;
    
    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1'
      });
    }
    
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    const itemIndex = cart.items.findIndex(
      item => item._id.toString() === id
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
    
    const product = await Product.findById(cart.items[itemIndex].product);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    if (product.stockQuantity < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }
    
    cart.items[itemIndex].quantity = quantity;
    
    cart.total = cart.items.reduce((total, item) => {
      const itemProduct = item.product._id ? item.product : product;
      return total + (item.quantity * itemProduct.price);
    }, 0);
    
    await cart.save();
    await cart.populate('items.product', 'name price imageUrl');
    
    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error while updating cart'
    });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    const itemIndex = cart.items.findIndex(
      item => item._id.toString() === id
    );
    
    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
    
    cart.items.splice(itemIndex, 1);
    
    if (cart.items.length === 0) {
      cart.total = 0;
    } else {
      await cart.populate('items.product', 'price');
      cart.total = cart.items.reduce((total, item) => {
        return total + (item.quantity * item.product.price);
      }, 0);
    }
    
    await cart.save();
    await cart.populate('items.product', 'name price imageUrl');
    
    res.json({
      success: true,
      data: cart,
      message: 'Item removed from cart'
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error while removing from cart'
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart
};