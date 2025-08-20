const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeRole } = require('../middlewares/auth');
const User = require('../models/User');
const Partner = require('../models/Partner');

// Tất cả routes trong admin đều cần admin role
router.use(authenticateToken, authorizeRole('admin'));

// GET /api/admin/dashboard - Dashboard tổng quan
router.get('/dashboard', async (req, res) => {
  try {
    // Lấy thống kê từ database
    const [totalUsers, totalPartners] = await Promise.all([
      User.count(),
      Partner.count()
    ]);

    // TODO: Implement orders và revenue khi có bảng orders
    const totalOrders = 0;
    const totalRevenue = 0;

    res.status(200).json({
      success: true,
      message: 'Admin dashboard data retrieved successfully',
      data: {
        totalUsers,
        totalPartners,
        totalOrders,
        totalRevenue
      }
    });
  } catch (error) {
    console.error('Get admin dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy dashboard',
      error: error.message
    });
  }
});

module.exports = router;
