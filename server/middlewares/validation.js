const { body, validationResult } = require('express-validator');

// Middleware để xử lý validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(error => ({
        field: error.path,
        message: error.msg,
        value: error.value
      }))
    });
  }
  next();
};

// Validation rules cho user registration
const validateUserRegistration = [
  body('full_name')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Tên phải từ 2-255 ký tự'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email không hợp lệ'),
  body('phone')
    .optional()
    .matches(/^[0-9+\-\s()]+$/)
    .withMessage('Số điện thoại không hợp lệ'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Mật khẩu phải có ít nhất 6 ký tự'),
  body('role')
    .optional()
    .isIn(['customer', 'partner', 'admin'])
    .withMessage('Role không hợp lệ'),
  handleValidationErrors
];

// Validation rules cho user login
const validateUserLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email không hợp lệ'),
  body('password')
    .notEmpty()
    .withMessage('Mật khẩu không được để trống'),
  handleValidationErrors
];

// Validation rules cho meal plan creation
const validateMealPlan = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Tên gói ăn phải từ 2-255 ký tự'),
  body('description')
    .optional()
    .isLength({ max: 1000 })
    .withMessage('Mô tả không được quá 1000 ký tự'),
  body('duration_days')
    .isInt({ min: 1, max: 365 })
    .withMessage('Số ngày phải từ 1-365'),
  body('target_audience')
    .optional()
    .isLength({ max: 255 })
    .withMessage('Đối tượng mục tiêu không được quá 255 ký tự'),
  handleValidationErrors
];

// Validation rules cho order creation
const validateOrder = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('Đơn hàng phải có ít nhất 1 món'),
  body('items.*.dish_id')
    .isUUID()
    .withMessage('ID món ăn không hợp lệ'),
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Số lượng phải là số nguyên dương'),
  body('delivery_address_id')
    .isUUID()
    .withMessage('ID địa chỉ giao hàng không hợp lệ'),
  handleValidationErrors
];

// Validation rules cho address creation
const validateAddress = [
  body('contact_name')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Tên liên hệ phải từ 2-255 ký tự'),
  body('contact_phone')
    .matches(/^[0-9+\-\s()]+$/)
    .withMessage('Số điện thoại không hợp lệ'),
  body('address_line')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Địa chỉ phải từ 10-500 ký tự'),
  body('city')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Thành phố phải từ 2-100 ký tự'),
  body('district')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Quận/huyện phải từ 2-100 ký tự'),
  handleValidationErrors
];

module.exports = {
  handleValidationErrors,
  validateUserRegistration,
  validateUserLogin,
  validateMealPlan,
  validateOrder,
  validateAddress
};

