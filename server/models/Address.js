const { postgresPool } = require('../config/database');

class Address {
  // Tạo địa chỉ mới
  static async create(addressData) {
    const { 
      user_id, 
      type = 'shipping', 
      contact_name, 
      contact_phone, 
      address_line, 
      city, 
      district, 
      postal_code, 
      latitude, 
      longitude, 
      is_default = false 
    } = addressData;
    
    // Nếu địa chỉ mới là default, bỏ default của các địa chỉ khác
    if (is_default) {
      await this.clearDefaultAddress(user_id, type);
    }
    
    const query = `
      INSERT INTO addresses (
        user_id, type, contact_name, contact_phone, address_line, 
        city, district, postal_code, latitude, longitude, is_default
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `;
    
    const values = [
      user_id, type, contact_name, contact_phone, address_line,
      city, district, postal_code, latitude, longitude, is_default
    ];
    
    try {
      const result = await postgresPool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Tìm địa chỉ theo ID
  static async findById(id) {
    const query = 'SELECT * FROM addresses WHERE id = $1';
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Tìm địa chỉ theo user_id
  static async findByUserId(userId, type = null) {
    let query = 'SELECT * FROM addresses WHERE user_id = $1';
    const values = [userId];
    
    if (type) {
      query += ' AND type = $2';
      values.push(type);
    }
    
    query += ' ORDER BY is_default DESC, created_at DESC';
    
    const result = await postgresPool.query(query, values);
    return result.rows;
  }

  // Tìm địa chỉ default của user
  static async findDefaultByUserId(userId, type = 'shipping') {
    const query = `
      SELECT * FROM addresses 
      WHERE user_id = $1 AND type = $2 AND is_default = true
    `;
    const result = await postgresPool.query(query, [userId, type]);
    return result.rows[0] || null;
  }

  // Cập nhật địa chỉ
  static async update(id, updateData) {
    const allowedFields = [
      'contact_name', 'contact_phone', 'address_line', 'city', 
      'district', 'postal_code', 'latitude', 'longitude', 'is_default'
    ];
    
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
      UPDATE addresses 
      SET ${updates.join(', ')}
      WHERE id = $${valueIndex}
      RETURNING *
    `;

    const result = await postgresPool.query(query, values);
    
    // Nếu địa chỉ này được set làm default, bỏ default của các địa chỉ khác
    if (updateData.is_default && result.rows[0]) {
      await this.clearDefaultAddress(result.rows[0].user_id, result.rows[0].type, id);
    }
    
    return result.rows[0] || null;
  }

  // Xóa địa chỉ
  static async delete(id) {
    const query = 'DELETE FROM addresses WHERE id = $1 RETURNING *';
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Bỏ default của các địa chỉ khác (trừ địa chỉ hiện tại)
  static async clearDefaultAddress(userId, type, excludeId = null) {
    let query = `
      UPDATE addresses 
      SET is_default = false, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $1 AND type = $2 AND is_default = true
    `;
    const values = [userId, type];
    
    if (excludeId) {
      query += ' AND id != $3';
      values.push(excludeId);
    }
    
    await postgresPool.query(query, values);
  }

  // Đặt địa chỉ làm default
  static async setDefault(id) {
    // Lấy thông tin địa chỉ hiện tại
    const address = await this.findById(id);
    if (!address) {
      throw new Error('Địa chỉ không tồn tại');
    }
    
    // Bỏ default của các địa chỉ khác
    await this.clearDefaultAddress(address.user_id, address.type, id);
    
    // Đặt địa chỉ này làm default
    const query = `
      UPDATE addresses 
      SET is_default = true, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }

  // Lấy địa chỉ gần nhất (dựa trên coordinates)
  static async findNearest(userId, type, latitude, longitude, limit = 5) {
    const query = `
      SELECT *, 
        (6371 * acos(cos(radians($3)) * cos(radians(latitude)) * 
         cos(radians(longitude) - radians($4)) + 
         sin(radians($3)) * sin(radians(latitude)))) AS distance
      FROM addresses 
      WHERE user_id = $1 AND type = $2 AND latitude IS NOT NULL AND longitude IS NOT NULL
      ORDER BY distance
      LIMIT $5
    `;
    
    const values = [userId, type, latitude, longitude, limit];
    const result = await postgresPool.query(query, values);
    return result.rows;
  }

  // Validate địa chỉ (kiểm tra xem có đủ thông tin không)
  static validateAddress(addressData) {
    const required = ['address_line', 'city', 'district'];
    const missing = required.filter(field => !addressData[field]);
    
    if (missing.length > 0) {
      throw new Error(`Thiếu thông tin: ${missing.join(', ')}`);
    }
    
    return true;
  }
}

module.exports = Address;

