const messageService = require('../../services/message.service');

const toPayload = (doc) => (doc?.toJSON ? doc.toJSON() : doc);

const registerChatHandlers = (io, socket) => {
  socket.on('join_room', ({ roomId, username }) => {
    if (!roomId) return;

    socket.join(roomId);
    socket.data.username = username;
    socket.data.roomId = roomId;

    socket.to(roomId).emit('user_joined', {
      username,
      roomId,
      socketId: socket.id,
    });
  });

  socket.on('leave_room', ({ roomId, username }) => {
    if (!roomId) return;

    socket.leave(roomId);
    socket.to(roomId).emit('user_left', {
      username,
      roomId,
      socketId: socket.id,
    });
  });

  socket.on('send_message', async (payload, callback) => {
    try {
      const { username, message } = payload || {};

      if (!username || !message) {
        if (typeof callback === 'function') {
          callback({ success: false, message: 'username and message are required' });
        }
        return;
      }

      const savedMessage = await messageService.createMessage({ username, message });
      const data = toPayload(savedMessage);

      io.emit('new_message', data);

      if (typeof callback === 'function') {
        callback({ success: true, data });
      }
    } catch (error) {
      if (typeof callback === 'function') {
        callback({ success: false, message: error.message });
      }
    }
  });

  socket.on('typing', ({ roomId, username, isTyping }) => {
    if (!roomId) return;
    socket.to(roomId).emit('typing', { username, isTyping, roomId });
  });
};

module.exports = registerChatHandlers;
