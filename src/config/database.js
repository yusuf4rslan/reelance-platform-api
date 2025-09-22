const mongoose = require('mongoose');
const config = require('./config');

async function connectDatabase() {
  try {
    await mongoose.connect(config.mongoUri, { autoIndex: true });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

module.exports = { connectDatabase };