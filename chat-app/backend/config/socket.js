const getAllowedOrigins = require('./cors');

/**
 * Reusable Socket.io server options.
 * Extend here (transports, ping settings, adapters) as the app scales.
 */
const socketConfig = {
  cors: {
    origin: getAllowedOrigins(),
    methods: ['GET', 'POST'],
    credentials: true,
  },
  // Future: pingTimeout, pingInterval, path, adapter (Redis), etc.
};

module.exports = socketConfig;
