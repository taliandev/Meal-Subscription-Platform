const { postgresPool } = require('../config/database');

class Partner {
  // Tạo partner mới
  static async create(partnerData) {
    const { user_id, business_name, tax_id } = partnerData;
    
    const query = `
      INSERT INTO partners (user_id, business_name, tax_id, status, rating_avg, total_orders)
      VALUES ($1, $2, $3, 'pending', 0.0, 0)
      RETURNING id, user_id, business_name, tax_id, status, rating_avg, total_orders, created_at
    `;
    
    const values = [user_id, business_name, tax_id];
    
    try {
      const result = await postgresPool.query(query, values);
      return result.rows[0];
    } catch (error) {
      if (error.code === '23505') { // Unique constraint violation
        if (error.constraint.includes('user_id')) {
          throw new Error('User đã là partner');
        }
      }
      throw error;
    }
  }

  // Tìm partner theo ID
  static async findById(id) {
    const query = `
      SELECT p.*, u.full_name, u.email, u.phone
      FROM partners p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = $1
    `;
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Tìm partner theo user_id
  static async findByUserId(userId) {
    const query = `
      SELECT p.*, u.full_name, u.email, u.phone
      FROM partners p
      JOIN users u ON p.user_id = u.id
      WHERE p.user_id = $1
    `;
    const result = await postgresPool.query(query, [userId]);
    return result.rows[0] || null;
  }

  // Cập nhật thông tin partner
  static async update(id, updateData) {
    const allowedFields = ['business_name', 'tax_id', 'status'];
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
      UPDATE partners 
      SET ${updates.join(', ')}
      WHERE id = $${valueIndex}
      RETURNING *
    `;

    const result = await postgresPool.query(query, values);
    return result.rows[0] || null;
  }

  // Cập nhật rating
  static async updateRating(id, newRating) {
    const query = `
      UPDATE partners 
      SET rating_avg = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING id, rating_avg, updated_at
    `;
    
    const result = await postgresPool.query(query, [newRating, id]);
    return result.rows[0] || null;
  }

  // Tăng số đơn hàng
  static async incrementOrders(id) {
    const query = `
      UPDATE partners 
      SET total_orders = total_orders + 1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING id, total_orders, updated_at
    `;
    
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Lấy danh sách partners (cho admin)
  static async findAll(limit = 50, offset = 0, status = null) {
    let query = `
      SELECT p.*, u.full_name, u.email, u.phone
      FROM partners p
      JOIN users u ON p.user_id = u.id
    `;
    const values = [];
    let valueIndex = 1;

    if (status) {
      query += ` WHERE p.status = $${valueIndex}`;
      values.push(status);
      valueIndex++;
    }

    query += ` ORDER BY p.created_at DESC LIMIT $${valueIndex} OFFSET $${valueIndex + 1}`;
    values.push(limit, offset);

    const result = await postgresPool.query(query, values);
    return result.rows;
  }

  // Lấy partners đã được duyệt
  static async findApproved() {
    const query = `
      SELECT p.*, u.full_name, u.email, u.phone
      FROM partners p
      JOIN users u ON p.user_id = u.id
      WHERE p.status = 'approved'
      ORDER BY p.rating_avg DESC, p.total_orders DESC
    `;
    
    const result = await postgresPool.query(query);
    return result.rows;
  }

  // Đếm tổng số partners
  static async count(status = null) {
    let query = 'SELECT COUNT(*) FROM partners';
    const values = [];

    if (status) {
      query += ' WHERE status = $1';
      values.push(status);
    }

    const result = await postgresPool.query(query, values);
    return parseInt(result.rows[0].count);
  }

  // Duyệt partner
  static async approve(id) {
    const query = `
      UPDATE partners 
      SET status = 'approved', updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Từ chối partner
  static async reject(id) {
    const query = `
      UPDATE partners 
      SET status = 'suspended', updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Lấy thống kê partners
  static async getStats() {
    const query = `
      SELECT 
        COUNT(*) as total_partners,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_partners,
        COUNT(CASE WHEN status = 'approved' THEN 1 END) as approved_partners,
        COUNT(CASE WHEN status = 'suspended' THEN 1 END) as suspended_partners,
        AVG(rating_avg) as avg_rating,
        SUM(total_orders) as total_orders
      FROM partners
    `;
    
    const result = await postgresPool.query(query);
    return result.rows[0];
  }
}

module.exports = Partner;

