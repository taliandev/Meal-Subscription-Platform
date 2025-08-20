const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticateToken, authorizeRole } = require('../middlewares/auth');

// GET /api/users - Lấy danh sách users (chỉ admin)
router.get('/', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { limit = 50, offset = 0, role = null } = req.query;
    
    const users = await User.findAll(parseInt(limit), parseInt(offset), role);
    
    res.status(200).json({
      success: true,
      message: 'Users retrieved successfully',
      data: {
        users,
        pagination: {
          limit: parseInt(limit),
          offset: parseInt(offset),
          total: await User.count(role)
        }
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách users',
      error: error.message
    });
  }
});

// GET /api/users/:id - Lấy thông tin user theo ID (admin hoặc chính user đó)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Kiểm tra quyền truy cập
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User retrieved successfully',
      data: { user }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy thông tin user',
      error: error.message
    });
  }
});

// PUT /api/users/:id - Cập nhật thông tin user
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Kiểm tra quyền truy cập
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Admin có thể cập nhật role, user thường không thể
    if (req.user.role !== 'admin' && updateData.role) {
      delete updateData.role;
    }

    const updatedUser = await User.update(id, updateData);
    
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: { user: updatedUser }
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi cập nhật user',
      error: error.message
    });
  }
});

// DELETE /api/users/:id - Xóa user (chỉ admin)
router.delete('/:id', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    
    // Không cho phép admin xóa chính mình
    if (req.user.id === id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete yourself'
      });
    }

    const deleted = await User.delete(id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi xóa user',
      error: error.message
    });
  }
});

// GET /api/users/stats - Thống kê users (chỉ admin)
router.get('/stats/overview', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const stats = {
      total: await User.count(),
      byRole: {
        customer: await User.count('customer'),
        partner: await User.count('partner'),
        admin: await User.count('admin')
      },
      byStatus: {
        active: await User.count('active'),
        inactive: await User.count('inactive'),
        banned: await User.count('banned')
      }
    };

    res.status(200).json({
      success: true,
      message: 'User stats retrieved successfully',
      data: stats
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy thống kê users',
      error: error.message
    });
  }
});

module.exports = router;
