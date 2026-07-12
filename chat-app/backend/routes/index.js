const express = require('express');
const userRoutes = require('./user.routes');
const messageRoutes = require('./message.routes');

const router = express.Router();

router.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is running' });
});

router.use('/users', userRoutes);
router.use('/messages', messageRoutes);

module.exports = router;
