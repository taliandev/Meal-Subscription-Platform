const { Pool } = require('pg');
const Redis = require('redis');
require('dotenv').config();

// PostgreSQL Configuration
const postgresPool = new Pool({
  connectionString: process.env.POSTGRES_URI,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// Redis Configuration
const redisClient = Redis.createClient({
  url: process.env.REDIS_URI
});

redisClient.on('error', (err) => {
  console.error('❌ Redis Client Error:', err);
});

redisClient.on('connect', () => {
  console.log('✅ Redis connected successfully');
});

const connectRedis = async () => {
  try {
    await redisClient.connect();
  } catch (error) {
    console.error('❌ Redis connection error:', error);
  }
};

// Test database connections
const testConnections = async () => {
  try {
    // Test PostgreSQL
    const client = await postgresPool.connect();
    console.log('✅ PostgreSQL connected successfully');
    client.release();
    
    // Test Redis
    await connectRedis();
    
  } catch (error) {
    console.error('❌ Database connection test failed:', error);
    process.exit(1);
  }
};

module.exports = {
  postgresPool,
  redisClient,
  connectRedis,
  testConnections
};

