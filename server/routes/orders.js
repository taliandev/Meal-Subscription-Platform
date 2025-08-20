const express = require('express');
const router = express.Router();

// GET /api/orders - Lấy danh sách đơn hàng của user
router.get('/', async (req, res) => {
  try {
    // TODO: Implement orders logic
    res.status(200).json({
      success: true,
      message: 'Orders endpoint - chưa implement',
      data: []
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách đơn hàng',
      error: error.message
    });
  }
});

module.exports = router;

