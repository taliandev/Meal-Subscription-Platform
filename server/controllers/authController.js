const User = require('../models/User');
const Partner = require('../models/Partner');
const { generateToken } = require('../config/jwt');

class AuthController {
  // Đăng ký user mới
  static async register(req, res) {
    try {
      const { full_name, email, phone, password, confirmPassword, role = 'customer' } = req.body;

      // Kiểm tra password confirmation
      if (password !== confirmPassword) {
        return res.status(400).json({
          success: false,
          message: 'Mật khẩu xác nhận không khớp'
        });
      }

      // Kiểm tra xem email đã tồn tại chưa
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Email đã tồn tại'
        });
      }

      // Kiểm tra xem phone đã tồn tại chưa
      if (phone) {
        const existingPhone = await User.findByPhone(phone);
        if (existingPhone) {
          return res.status(409).json({
            success: false,
            message: 'Số điện thoại đã tồn tại'
          });
        }
      }

      // Tạo user mới
      const newUser = await User.create({
        full_name,
        email,
        phone,
        password,
        role
      });

      // Nếu là partner, tạo partner record
      let partner = null;
      if (role === 'partner') {
        const { business_name, tax_id } = req.body;
        if (!business_name) {
          return res.status(400).json({
            success: false,
            message: 'Tên doanh nghiệp là bắt buộc cho partner'
          });
        }
        
        partner = await Partner.create({
          user_id: newUser.id,
          business_name,
          tax_id
        });
      }

      // Tạo JWT token
      const token = generateToken({
        id: newUser.id,
        email: newUser.email,
        role: newUser.role
      });

      // Loại bỏ password_hash khỏi response
      const { password_hash, ...userResponse } = newUser;

      res.status(201).json({
        success: true,
        message: 'Đăng ký thành công',
        data: {
          user: userResponse,
          token,
          refreshToken: token // Tạm thời dùng token làm refreshToken
        }
      });

    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi đăng ký',
        error: error.message
      });
    }
  }

  // Đăng nhập
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Tìm user theo email
      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Email hoặc mật khẩu không đúng'
        });
      }

      // Kiểm tra status
      if (user.status !== 'active') {
        return res.status(401).json({
          success: false,
          message: 'Tài khoản đã bị khóa hoặc không hoạt động'
        });
      }

      // Kiểm tra password
      const isValidPassword = await User.verifyPassword(password, user.password_hash);
      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          message: 'Email hoặc mật khẩu không đúng'
        });
      }

      // Cập nhật last_login
      await User.updateLastLogin(user.id);

      // Tạo JWT token
      const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role
      });

      // Lấy thông tin partner nếu có
      let partner = null;
      if (user.role === 'partner') {
        partner = await Partner.findByUserId(user.id);
      }

      // Loại bỏ password_hash khỏi response
      const { password_hash, ...userResponse } = user;

      res.status(200).json({
        success: true,
        message: 'Đăng nhập thành công',
        data: {
          user: userResponse,
          token,
          refreshToken: token // Tạm thời dùng token làm refreshToken
        }
      });

    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi đăng nhập',
        error: error.message
      });
    }
  }

  // Lấy thông tin user hiện tại
  static async getCurrentUser(req, res) {
    try {
      const userId = req.user.id;
      
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User không tồn tại'
        });
      }

      // Lấy thông tin partner nếu có
      let partner = null;
      if (user.role === 'partner') {
        partner = await Partner.findByUserId(user.id);
      }

      // Loại bỏ password_hash khỏi response
      const { password_hash, ...userResponse } = user;

      res.status(200).json({
        success: true,
        data: {
          user: userResponse,
          partner: partner
        }
      });

    } catch (error) {
      console.error('Get current user error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi lấy thông tin user',
        error: error.message
      });
    }
  }

  // Đổi mật khẩu
  static async changePassword(req, res) {
    try {
      const userId = req.user.id;
      const { currentPassword, newPassword } = req.body;

      // Lấy user hiện tại
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User không tồn tại'
        });
      }

      // Kiểm tra mật khẩu hiện tại
      const isValidPassword = await User.verifyPassword(currentPassword, user.password_hash);
      if (!isValidPassword) {
        return res.status(400).json({
          success: false,
          message: 'Mật khẩu hiện tại không đúng'
        });
      }

      // Cập nhật mật khẩu mới
      await User.updatePassword(userId, newPassword);

      res.status(200).json({
        success: true,
        message: 'Đổi mật khẩu thành công'
      });

    } catch (error) {
      console.error('Change password error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi đổi mật khẩu',
        error: error.message
      });
    }
  }

  // Quên mật khẩu (gửi email reset)
  static async forgotPassword(req, res) {
    try {
      const { email } = req.body;

      // Tìm user theo email
      const user = await User.findByEmail(email);
      if (!user) {
        // Không trả về lỗi để tránh user enumeration
        return res.status(200).json({
          success: true,
          message: 'Nếu email tồn tại, chúng tôi sẽ gửi link reset mật khẩu'
        });
      }

      // TODO: Implement email sending logic
      // Gửi email với link reset mật khẩu

      res.status(200).json({
        success: true,
        message: 'Nếu email tồn tại, chúng tôi sẽ gửi link reset mật khẩu'
      });

    } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi xử lý quên mật khẩu',
        error: error.message
      });
    }
  }

  // Reset mật khẩu
  static async resetPassword(req, res) {
    try {
      const { token, newPassword } = req.body;

      // TODO: Implement token verification logic
      // Verify reset token và lấy user_id

      res.status(200).json({
        success: true,
        message: 'Reset mật khẩu thành công'
      });

    } catch (error) {
      console.error('Reset password error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi reset mật khẩu',
        error: error.message
      });
    }
  }

  // Refresh token
  static async refreshToken(req, res) {
    try {
      const userId = req.user.id;
      
      const user = await User.findById(userId);
      if (!user || user.status !== 'active') {
        return res.status(401).json({
          success: false,
          message: 'User không hợp lệ'
        });
      }

      // Tạo JWT token mới
      const newToken = generateToken({
        id: user.id,
        email: user.email,
        role: user.role
      });

      res.status(200).json({
        success: true,
        data: {
          token: newToken
        }
      });

    } catch (error) {
      console.error('Refresh token error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi refresh token',
        error: error.message
      });
    }
  }

  // Logout
  static async logout(req, res) {
    try {
      // Trong thực tế, bạn có thể:
      // 1. Thêm token vào blacklist
      // 2. Ghi log logout
      // 3. Gửi thông báo cho các service khác
      
      res.status(200).json({
        success: true,
        message: 'Đăng xuất thành công'
      });

    } catch (error) {
      console.error('Logout error:', error);
      res.status(500).json({
        success: false,
        message: 'Lỗi đăng xuất',
        error: error.message
      });
    }
  }
}

module.exports = AuthController;

