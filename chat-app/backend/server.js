const http = require('http');
const createApp = require('./app');
const { config, connectDB } = require('./config');
const { initSocket } = require('./socket');

const startServer = async () => {
  await connectDB();

  const app = createApp();
  const server = http.createServer(app);

  const io = initSocket(server);
  app.set('io', io);

  server.listen(config.port, () => {
    console.log(`Server running in ${config.nodeEnv} mode on port ${config.port}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
