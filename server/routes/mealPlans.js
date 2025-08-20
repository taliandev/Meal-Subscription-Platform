const express = require('express');
const router = express.Router();
const MealPlan = require('../models/MealPlan');

// GET /api/meal-plans - Lấy danh sách gói ăn (public)
router.get('/', async (req, res) => {
  try {
    const plans = await MealPlan.findAll();
    res.status(200).json({ success: true, data: { plans } });
  } catch (error) {
    console.error('Get meal plans error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách gói ăn',
      error: error.message
    });
  }
});

// GET /api/meal-plans/:id - Chi tiết gói ăn
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const plan = await MealPlan.findById(id);
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy gói ăn' });
    }
    res.status(200).json({ success: true, data: { plan } });
  } catch (error) {
    console.error('Get meal plan detail error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy chi tiết gói ăn',
      error: error.message
    });
  }
});

module.exports = router;

