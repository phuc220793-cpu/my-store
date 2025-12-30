require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// Route đặt hàng
const orderRoutes = require('./routes/orderRoutes');
const cookieParser = require('cookie-parser');
const app = express();
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Import và sử dụng routes cho sản phẩm
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);


// Import và sử dụng routes cho xác thực
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Route đổi mật khẩu
const changePasswordRoute = require('./routes/changePassword');
app.use('/api/change-password', changePasswordRoute);


// Đăng ký route đặt hàng
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/my-store';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
