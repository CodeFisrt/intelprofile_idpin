const config = require('../config');

const errorHandler = (err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || err.status || 500;
  const message = config.env === 'production' && status === 500 ? 'Internal server error' : (err.message || 'Internal server error');
  res.status(status).json({ success: false, error: message });
};

module.exports = errorHandler;
