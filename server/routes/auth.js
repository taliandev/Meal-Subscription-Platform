const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { authenticateToken } = require('../middlewares/auth');
const { 
  validateUserRegistration, 
  validateUserLogin 
} = require('../middlewares/validation');

// POST /api/auth/register - Đăng ký user mới
router.post('/register', validateUserRegistration, AuthController.register);

// POST /api/auth/login - Đăng nhập
router.post('/login', validateUserLogin, AuthController.login);

// GET /api/auth/me - Lấy thông tin user hiện tại (cần authentication)
router.get('/me', authenticateToken, AuthController.getCurrentUser);

// POST /api/auth/logout - Đăng xuất (cần authentication)
router.post('/logout', authenticateToken, AuthController.logout);

// POST /api/auth/change-password - Đổi mật khẩu (cần authentication)
router.post('/change-password', authenticateToken, AuthController.changePassword);

// POST /api/auth/forgot-password - Quên mật khẩu
router.post('/forgot-password', AuthController.forgotPassword);

// POST /api/auth/reset-password - Reset mật khẩu
router.post('/reset-password', AuthController.resetPassword);

// POST /api/auth/refresh-token - Refresh JWT token (cần authentication)
router.post('/refresh-token', authenticateToken, AuthController.refreshToken);

module.exports = router;

