const { Sequelize } = require('sequelize');
const config = require('../config');

const sequelize = new Sequelize(config.db.name, config.db.user, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: config.db.dialect,
  pool: config.db.pool,
  define: config.db.define,
  logging: config.env === 'development' ? console.log : false,
});

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL connection established.');
    return true;
  } catch (err) {
    console.error('Unable to connect to MySQL:', err.message);
    return false;
  }
};

module.exports = { sequelize, testConnection };
