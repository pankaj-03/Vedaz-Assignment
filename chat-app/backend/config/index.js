const config = require('./env');
const connectDB = require('./db');
const socketConfig = require('./socket');

module.exports = {
  config,
  connectDB,
  socketConfig,
};
