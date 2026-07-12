const messageService = require('../services/message.service');
const asyncHandler = require('../middleware/asyncHandler');
const { getIO } = require('../socket');

const toPayload = (doc) => (doc?.toJSON ? doc.toJSON() : doc);

const getMessages = asyncHandler(async (req, res) => {
  const messages = await messageService.getMessages();
  res.status(200).json({ success: true, data: messages });
});

const createMessage = asyncHandler(async (req, res) => {
  const { username, message } = req.body;
  const savedMessage = await messageService.createMessage({ username, message });
  const payload = toPayload(savedMessage);

  getIO().emit('new_message', payload);

  res.status(201).json({ success: true, data: payload });
});

module.exports = {
  getMessages,
  createMessage,
};
