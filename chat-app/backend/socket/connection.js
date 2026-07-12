const registerHandlers = require('./handlers');

/**
 * Registers core lifecycle listeners for a connected socket.
 * Domain events live in handlers/ so this stays focused on connection/disconnect.
 */
const handleConnection = (io, socket) => {
  console.log(`Socket connected: ${socket.id}`);

  registerHandlers(io, socket);

  socket.on('disconnect', (reason) => {
    handleDisconnect(socket, reason);
  });

  socket.on('error', (error) => {
    console.error(`Socket error (${socket.id}):`, error.message);
  });
};

const handleDisconnect = (socket, reason) => {
  console.log(`Socket disconnected: ${socket.id} (${reason})`);

  // Future: presence cleanup, room leave broadcasts, session teardown, etc.
};

module.exports = {
  handleConnection,
  handleDisconnect,
};
