
const express = require('express');
const { auth, admin } = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// Lấy thông tin tài khoản hiện tại
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id, '-password');
    if (!user) return res.status(404).json({ message: 'Không tìm thấy tài khoản' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// Lấy danh sách user (chỉ admin)
router.get('/', auth, admin, async (req, res) => {
  try {
    const users = await User.find({}, '-password'); // Ẩn mật khẩu
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// Xóa user (chỉ admin)
router.delete('/:id', auth, admin, async (req, res) => {
  try {
    if (req.user._id === req.params.id) {
      return res.status(400).json({ message: 'Không thể tự xóa chính mình' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa user' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// Cập nhật quyền user (chỉ admin)
router.patch('/:id', auth, admin, async (req, res) => {
  try {
    const { isAdmin } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { isAdmin }, { new: true, select: '-password' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

module.exports = router;
