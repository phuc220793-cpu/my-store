const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware xác thực token
async function auth(req, res, next) {
  // Lấy token từ cookie hoặc header
  const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(' ')[1]);
  if (!token) {
    return res.status(401).json({ message: 'Không có token' });
  }
  try {
    const decoded = jwt.verify(token, 'secret_key');
    req.user = await User.findById(decoded.userId).select('-password');
    if (!req.user) return res.status(401).json({ message: 'Token không hợp lệ' });
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token không hợp lệ' });
  }
}

// Middleware kiểm tra quyền admin
function admin(req, res, next) {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: 'Chỉ admin mới được phép' });
  }
}

module.exports = { auth, admin };
