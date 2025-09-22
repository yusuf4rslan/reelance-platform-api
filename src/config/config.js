require('dotenv').config();

const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/freelance-platform',
  jwt: {
    accessSecret: process.env.JWT_SECRET || 'change-me-in-env',
    accessExpire: process.env.JWT_EXPIRE || '7d',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'change-refresh-in-env',
    refreshExpire: process.env.JWT_REFRESH_EXPIRE || '30d',
  },
};

module.exports = config;