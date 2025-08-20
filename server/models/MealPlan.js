const { postgresPool } = require('../config/database');

class MealPlanModel {
  static async findAll() {
    const query = `
      SELECT id, name, description, duration_days, price_per_day, total_price, status, created_at, partner_name, meals_per_day, tags, image_url
      FROM meal_plans
      WHERE status = 'active'
      ORDER BY created_at DESC
    `;
    const result = await postgresPool.query(query);
    return result.rows || [];
  }

  static async findById(id) {
    const query = `
      SELECT id, name, description, duration_days, price_per_day, total_price, status, created_at, partner_name, meals_per_day, tags, image_url
      FROM meal_plans
      WHERE id = $1
    `;
    const result = await postgresPool.query(query, [id]);
    return result.rows[0] || null;
  }
}

module.exports = MealPlanModel;


