const { postgresPool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  // Tạo user mới
  static async create(userData) {
    const { full_name, email, phone, password, role = 'customer' } = userData;
    
    // Hash password
    const saltRounds = 12;
    const password_hash = await bcrypt.hash(password, saltRounds);
    
    const query = `
      INSERT INTO users (full_name, email, phone, password_hash, role, status)
      VALUES ($1, $2, $3, $4, $5, 'active')
      RETURNING id, full_name, email, phone, role, status, created_at
    `;
    
    const values = [full_name, email, phone, password_hash, role];
    
    try {
      const result = await postgresPool.query(query, values);
      return result.rows[0];
    } catch (error) {
      if (error.code === '23505') { // Unique constraint violation
        if (error.constraint.includes('email')) {
          throw new Error('Email đã tồn tại');
        }
        if (error.constraint.includes('phone')) {
          throw new Error('Số điện thoại đã tồn tại');
        }
      }
      throw error;
    }
  }

  // Tìm user theo email
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await postgresPool.query(query, [email]);
    return result.rows[0] || null;
  }

  // Tìm user theo ID
  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Tìm user theo phone
  static async findByPhone(phone) {
    const query = 'SELECT * FROM users WHERE phone = $1';
    const result = await postgresPool.query(query, [phone]);
    return result.rows[0] || null;
  }

  // Cập nhật thông tin user
  static async update(id, updateData) {
    const allowedFields = ['full_name', 'phone', 'status'];
    const updates = [];
    const values = [];
    let valueIndex = 1;

    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key) && value !== undefined) {
        updates.push(`${key} = $${valueIndex}`);
        values.push(value);
        valueIndex++;
      }
    }

    if (updates.length === 0) {
      throw new Error('Không có trường nào để cập nhật');
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE users 
      SET ${updates.join(', ')}
      WHERE id = $${valueIndex}
      RETURNING id, full_name, email, phone, role, status, updated_at
    `;

    const result = await postgresPool.query(query, values);
    return result.rows[0] || null;
  }

  // Cập nhật password
  static async updatePassword(id, newPassword) {
    const saltRounds = 12;
    const password_hash = await bcrypt.hash(newPassword, saltRounds);
    
    const query = `
      UPDATE users 
      SET password_hash = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING id, updated_at
    `;
    
    const result = await postgresPool.query(query, [password_hash, id]);
    return result.rows[0] || null;
  }

  // Cập nhật last_login
  static async updateLastLogin(id) {
    const query = `
      UPDATE users 
      SET last_login_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING id, last_login_at
    `;
    
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Xóa user (soft delete)
  static async delete(id) {
    const query = `
      UPDATE users 
      SET status = 'inactive', updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING id, status, updated_at
    `;
    
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Lấy danh sách users (cho admin)
  static async findAll(limit = 50, offset = 0, role = null) {
    let query = 'SELECT id, full_name, email, phone, role, status, created_at FROM users';
    const values = [];
    let valueIndex = 1;

    if (role) {
      query += ` WHERE role = $${valueIndex}`;
      values.push(role);
      valueIndex++;
    }

    query += ` ORDER BY created_at DESC LIMIT $${valueIndex} OFFSET $${valueIndex + 1}`;
    values.push(limit, offset);

    const result = await postgresPool.query(query, values);
    return result.rows;
  }

  // Đếm tổng số users
  static async count(role = null) {
    let query = 'SELECT COUNT(*) FROM users';
    const values = [];

    if (role) {
      query += ' WHERE role = $1';
      values.push(role);
    }

    const result = await postgresPool.query(query, values);
    return parseInt(result.rows[0].count);
  }

  // Kiểm tra password
  static async verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

module.exports = User;

