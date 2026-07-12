const express = require('express');
const cors = require('cors');
const getAllowedOrigins = require('./config/cors');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error.middleware');

const createApp = () => {
  const app = express();
  const allowedOrigins = getAllowedOrigins();

  app.use(
    cors({
      origin(origin, callback) {
        // Non-browser clients (curl, Postman, same-origin) may omit Origin
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
      },
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use('/api', routes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};

module.exports = createApp;
