const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./Models/Product');

dotenv.config();

const products = [
  {
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    description: "High-quality wireless headphones with noise cancellation",
    stockQuantity: 50,
    category: "Electronics",
    imageUrl: "https://example.com/headphones.jpg"
  },
  {
    name: "Smartphone",
    price: 599.99,
    description: "Latest smartphone with high-resolution camera",
    stockQuantity: 30,
    category: "Electronics",
    imageUrl: "https://example.com/smartphone.jpg"
  },
  {
    name: "Laptop",
    price: 999.99,
    description: "Powerful laptop for work and gaming",
    stockQuantity: 20,
    category: "Electronics",
    imageUrl: "https://example.com/laptop.jpg"
  },
  {
    name: "Running Shoes",
    price: 89.99,
    description: "Comfortable running shoes for athletes",
    stockQuantity: 100,
    category: "Fashion",
    imageUrl: "https://example.com/shoes.jpg"
  },
  {
    name: "Coffee Maker",
    price: 49.99,
    description: "Automatic coffee maker for your morning brew",
    stockQuantity: 40,
    category: "Home",
    imageUrl: "https://example.com/coffeemaker.jpg"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert new products
    await Product.insertMany(products);
    console.log('Added sample products to database');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();