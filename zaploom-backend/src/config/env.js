/**
 * Environment Configuration Loader
 * Validates and loads environment variables
 */

require('dotenv').config();

const env = {
  // Server
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',

  // MongoDB
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/admin_boilerplate',

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3001,http://localhost:5173',

  // Path Configuration
  ADMIN_BASE_PATH: process.env.ADMIN_BASE_PATH || '/admin',
  API_BASE_PATH: process.env.API_BASE_PATH || '/api',

  // Base URL (for uploads)
  BASE_URL: process.env.BASE_URL || 'http://localhost:3000',
};

// Validate required environment variables in production
const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'];
requiredEnvVars.forEach((varName) => {
  if (!process.env[varName] && process.env.NODE_ENV === 'production') {
    console.error(`❌ Missing required environment variable: ${varName}`);
    process.exit(1);
  }
});

module.exports = env;
