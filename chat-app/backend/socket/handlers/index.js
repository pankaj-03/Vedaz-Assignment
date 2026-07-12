const registerChatHandlers = require('./chat.handler');

/**
 * Central registry for Socket.io event handlers.
 * Add new domains here without touching connection lifecycle or routes.
 */
const registerHandlers = (io, socket) => {
  registerChatHandlers(io, socket);
  // registerNotificationHandlers(io, socket);
  // registerPresenceHandlers(io, socket);
};

module.exports = registerHandlers;
