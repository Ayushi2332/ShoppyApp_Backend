# ShoppyGlobe E-commerce Backend API

A Node.js and Express.js backend API for the ShoppyGlobe e-commerce application.

## Features

- User authentication with JWT
- Product management
- Shopping cart functionality
- MongoDB integration
- Input validation and error handling

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product by ID

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove item from cart

## Setup Instructions

1. Install dependencies: `npm install`
2. Create a `.env` file with your environment variables
3. Start MongoDB locally or use MongoDB Atlas
4. Seed the database: `npm run seed`
5. Start the server: `npm run dev`

## Environment Variables

Create a `.env` file with the following variables:
