const Message = require('../models/message.model');

const getMessages = async () => {
  return Message.find().sort({ createdAt: 1 });
};

const createMessage = async ({ username, message }) => {
  return Message.create({ username, message });
};

module.exports = {
  getMessages,
  createMessage,
};
