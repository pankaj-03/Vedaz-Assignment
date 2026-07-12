const config = require('./env');

/**
 * Origins allowed for browser clients.
 * In development, both localhost and 127.0.0.1 are accepted (browsers treat them as different origins).
 */
const getAllowedOrigins = () => {
  const primary = config.clientUrl;
  const origins = new Set([primary]);

  if (config.nodeEnv !== 'production') {
    try {
      const url = new URL(primary);
      const altHost = url.hostname === 'localhost' ? '127.0.0.1' : 'localhost';
      origins.add(`${url.protocol}//${altHost}${url.port ? `:${url.port}` : ''}`);
    } catch {
      origins.add('http://localhost:3000');
      origins.add('http://127.0.0.1:3000');
    }
  }

  return [...origins];
};

module.exports = getAllowedOrigins;
