require('dotenv').config();
const config = require('./src/config/config');
const { connectDatabase } = require('./src/config/database');
const app = require('./src/app');

connectDatabase();

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});