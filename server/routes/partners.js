const express = require('express');
const router = express.Router();
const Partner = require('../models/Partner');
const { authenticateToken, authorizeRole } = require('../middlewares/auth');

// GET /api/partners - Lấy danh sách partners (public hoặc admin)
router.get('/', async (req, res) => {
  try {
    const { limit = 50, offset = 0, status = null } = req.query;
    
    // Nếu không phải admin, chỉ trả về partners đã được duyệt
    if (!req.user || req.user.role !== 'admin') {
      const approvedPartners = await Partner.findApproved();
      return res.status(200).json({
        success: true,
        message: 'Approved partners retrieved successfully',
        data: {
          partners: approvedPartners,
          pagination: {
            limit: approvedPartners.length,
            offset: 0,
            total: approvedPartners.length
          }
        }
      });
    }

    // Admin có thể xem tất cả partners
    const partners = await Partner.findAll(parseInt(limit), parseInt(offset), status);
    
    res.status(200).json({
      success: true,
      message: 'Partners retrieved successfully',
      data: {
        partners,
        pagination: {
          limit: parseInt(limit),
          offset: parseInt(offset),
          total: await Partner.count(status)
        }
      }
    });
  } catch (error) {
    console.error('Get partners error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách partners',
      error: error.message
    });
  }
});

// GET /api/partners/approved - Lấy danh sách partners đã được duyệt (public)
router.get('/approved', async (req, res) => {
  try {
    const approvedPartners = await Partner.findApproved();
    
    res.status(200).json({
      success: true,
      message: 'Approved partners retrieved successfully',
      data: {
        partners: approvedPartners,
        pagination: {
          limit: approvedPartners.length,
          offset: 0,
          total: approvedPartners.length
        }
      }
    });
  } catch (error) {
    console.error('Get approved partners error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách partners đã duyệt',
      error: error.message
    });
  }
});

// GET /api/partners/:id - Lấy thông tin partner theo ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const partner = await Partner.findById(id);
    
    if (!partner) {
      return res.status(404).json({
        success: false,
        message: 'Partner not found'
      });
    }

    // Nếu không phải admin và partner chưa được duyệt, không cho xem
    if ((!req.user || req.user.role !== 'admin') && partner.status !== 'approved') {
      return res.status(403).json({
        success: false,
        message: 'Partner not available'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Partner retrieved successfully',
      data: { partner }
    });
  } catch (error) {
    console.error('Get partner error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy thông tin partner',
      error: error.message
    });
  }
});

// PUT /api/partners/:id - Cập nhật thông tin partner (admin hoặc chính partner đó)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Kiểm tra quyền truy cập
    if (req.user.role !== 'admin' && req.user.id !== partner.user_id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Chỉ admin mới có thể cập nhật status
    if (req.user.role !== 'admin' && updateData.status) {
      delete updateData.status;
    }

    const updatedPartner = await Partner.update(id, updateData);
    
    if (!updatedPartner) {
      return res.status(404).json({
        success: false,
        message: 'Partner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Partner updated successfully',
      data: { partner: updatedPartner }
    });
  } catch (error) {
    console.error('Update partner error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi cập nhật partner',
      error: error.message
    });
  }
});

// POST /api/partners/:id/approve - Duyệt partner (chỉ admin)
router.post('/:id/approve', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    
    const approvedPartner = await Partner.approve(id);
    
    if (!approvedPartner) {
      return res.status(404).json({
        success: false,
        message: 'Partner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Partner approved successfully',
      data: { partner: approvedPartner }
    });
  } catch (error) {
    console.error('Approve partner error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi duyệt partner',
      error: error.message
    });
  }
});

// POST /api/partners/:id/reject - Từ chối partner (chỉ admin)
router.post('/:id/reject', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    
    const rejectedPartner = await Partner.reject(id);
    
    if (!rejectedPartner) {
      return res.status(404).json({
        success: false,
        message: 'Partner not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Partner rejected successfully',
      data: { partner: rejectedPartner }
    });
  } catch (error) {
    console.error('Reject partner error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi từ chối partner',
      error: error.message
    });
  }
});

// GET /api/partners/stats/overview - Thống kê partners (chỉ admin)
router.get('/stats/overview', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const stats = await Partner.getStats();
    
    res.status(200).json({
      success: true,
      message: 'Partner stats retrieved successfully',
      data: stats
    });
  } catch (error) {
    console.error('Get partner stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy thống kê partners',
      error: error.message
    });
  }
});

module.exports = router;
