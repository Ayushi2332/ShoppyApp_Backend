const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const productRoute = require('./routes/products');
const cartRoutes = require('./routes/cart');
const authRoute = require("./routes/auth");

dotenv.config();

const app = express();
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
  res.send('Shoppy API is running...');
});

app.use("/api",productRoute)
app.use("/api",cartRoutes)
app.use("/api", authRoute)
// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
