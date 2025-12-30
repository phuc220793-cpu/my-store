
const express = require('express');
const { auth } = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');

const router = express.Router();
// Lấy danh sách đơn hàng (admin hoặc user)
router.get('/', auth, async (req, res) => {
  try {
    // Nếu là admin, trả về tất cả đơn hàng; nếu không, chỉ trả về đơn của user hiện tại
    const query = req.user && req.user.isAdmin ? {} : { user: req.user._id };
    const orders = await Order.find(query).populate('items.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

// Đặt hàng
router.post('/', auth, async (req, res) => {
  const { items } = req.body; // [{ product: productId, quantity }]
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Không có sản phẩm trong đơn hàng' });
  }
  try {
    // Kiểm tra tồn kho và giảm số lượng
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
      if (product.countInStock < item.quantity) {
        return res.status(400).json({ message: `Sản phẩm ${product.name} không đủ hàng` });
      }
      product.countInStock -= item.quantity;
      await product.save();
    }
    // Lưu đơn hàng
    const order = new Order({ user: req.user._id, items });
    await order.save();
    res.status(201).json({ message: 'Đặt hàng thành công', order });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server' });
  }
});

module.exports = router;
