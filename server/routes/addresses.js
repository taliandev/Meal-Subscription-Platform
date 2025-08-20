const express = require('express');
const router = express.Router();
const Address = require('../models/Address');
const { authenticateToken } = require('../middlewares/auth');
const { validateAddress } = require('../middlewares/validation');

// GET /api/addresses - Lấy danh sách địa chỉ của user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { type } = req.query;
    
    const addresses = await Address.findByUserId(userId, type);
    
    res.status(200).json({
      success: true,
      message: 'Addresses retrieved successfully',
      data: {
        addresses,
        pagination: {
          limit: addresses.length,
          offset: 0,
          total: addresses.length
        }
      }
    });
  } catch (error) {
    console.error('Get addresses error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy danh sách địa chỉ',
      error: error.message
    });
  }
});

// GET /api/addresses/default - Lấy địa chỉ mặc định
router.get('/default', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { type = 'shipping' } = req.query;
    
    const defaultAddress = await Address.findDefaultByUserId(userId, type);
    
    if (!defaultAddress) {
      return res.status(404).json({
        success: false,
        message: 'No default address found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Default address retrieved successfully',
      data: { address: defaultAddress }
    });
  } catch (error) {
    console.error('Get default address error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy địa chỉ mặc định',
      error: error.message
    });
  }
});

// POST /api/addresses - Tạo địa chỉ mới
router.post('/', authenticateToken, validateAddress, async (req, res) => {
  try {
    const userId = req.user.id;
    const addressData = { ...req.body, user_id: userId };
    
    // Nếu địa chỉ mới là default, bỏ default của các địa chỉ khác
    if (addressData.is_default) {
      await Address.clearDefaultAddress(userId, addressData.type);
    }
    
    const newAddress = await Address.create(addressData);
    
    res.status(201).json({
      success: true,
      message: 'Address created successfully',
      data: { address: newAddress }
    });
  } catch (error) {
    console.error('Create address error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi tạo địa chỉ',
      error: error.message
    });
  }
});

// GET /api/addresses/:id - Lấy thông tin địa chỉ theo ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const address = await Address.findById(id);
    
    if (!address) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }

    // Kiểm tra quyền truy cập
    if (address.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Address retrieved successfully',
      data: { address }
    });
  } catch (error) {
    console.error('Get address error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy thông tin địa chỉ',
      error: error.message
    });
  }
});

// PUT /api/addresses/:id - Cập nhật địa chỉ
router.put('/:id', authenticateToken, validateAddress, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Kiểm tra quyền truy cập
    const address = await Address.findById(id);
    if (!address) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }

    if (address.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Nếu địa chỉ được đặt làm default, bỏ default của các địa chỉ khác
    if (updateData.is_default) {
      await Address.clearDefaultAddress(address.user_id, address.type, id);
    }
    
    const updatedAddress = await Address.update(id, updateData);
    
    res.status(200).json({
      success: true,
      message: 'Address updated successfully',
      data: { address: updatedAddress }
    });
  } catch (error) {
    console.error('Update address error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi cập nhật địa chỉ',
      error: error.message
    });
  }
});

// DELETE /api/addresses/:id - Xóa địa chỉ
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Kiểm tra quyền truy cập
    const address = await Address.findById(id);
    if (!address) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }

    if (address.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Không cho phép xóa địa chỉ default
    if (address.is_default) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete default address'
      });
    }
    
    await Address.delete(id);
    
    res.status(200).json({
      success: true,
      message: 'Address deleted successfully'
    });
  } catch (error) {
    console.error('Delete address error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi xóa địa chỉ',
      error: error.message
    });
  }
});

// POST /api/addresses/:id/set-default - Đặt địa chỉ làm mặc định
router.post('/:id/set-default', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Kiểm tra quyền truy cập
    const address = await Address.findById(id);
    if (!address) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }

    if (address.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }
    
    // Bỏ default của các địa chỉ khác cùng loại
    await Address.clearDefaultAddress(address.user_id, address.type, id);
    
    // Đặt địa chỉ này làm default
    const updatedAddress = await Address.setDefault(id);
    
    res.status(200).json({
      success: true,
      message: 'Address set as default successfully',
      data: { address: updatedAddress }
    });
  } catch (error) {
    console.error('Set default address error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi đặt địa chỉ mặc định',
      error: error.message
    });
  }
});

module.exports = router;
