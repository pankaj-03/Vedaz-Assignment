const { Server } = require('socket.io');
const socketConfig = require('../config/socket');
const { handleConnection } = require('./connection');

let io = null;

/**
 * Bootstraps Socket.io on the HTTP server.
 * Keep all socket wiring here — never inside routes.
 */
const initSocket = (httpServer) => {
  io = new Server(httpServer, socketConfig);

  io.on('connection', (socket) => {
    handleConnection(io, socket);
  });

  return io;
};

/**
 * Access the shared io instance from services/controllers (not routes).
 */
const getIO = () => {
  if (!io) {
    throw new Error('Socket.io has not been initialized. Call initSocket() first.');
  }
  return io;
};

module.exports = {
  initSocket,
  getIO,
};
