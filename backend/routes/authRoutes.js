const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Đăng ký
router.post('/register', async (req, res) => {
  const { username, password, fullName, phone, email, address } = req.body;
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ message: 'Tên đăng nhập đã tồn tại' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword, fullName, phone, email, address });
    await user.save();
    res.status(201).json({ message: 'Đăng ký thành công' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// Đăng nhập
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'Sai tên đăng nhập hoặc mật khẩu' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Sai tên đăng nhập hoặc mật khẩu' });
    // Tạo token (JWT)
    const token = jwt.sign({ userId: user._id }, 'secret_key', { expiresIn: '1d' });
    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // Để true nếu dùng HTTPS
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000
    });
    res.json({
      username: user.username,
      isAdmin: user.isAdmin,
      fullName: user.fullName,
      phone: user.phone,
      email: user.email,
      address: user.address
    });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

module.exports = router;
