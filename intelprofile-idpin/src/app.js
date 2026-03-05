const express = require('express');
const cors = require('cors');
const config = require('./config');
require('./database/models'); // Load models and associations
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const { testConnection } = require('./database/connection');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

app.use(errorHandler);

const start = async () => {
  const ok = await testConnection();
  if (!ok) process.exit(1);
  app.listen(config.port, () => {
    console.log(`IntelProfile IDPIN API running on port ${config.port}`);
  });
};

start().catch((err) => {
  console.error('Startup error:', err);
  process.exit(1);
});

module.exports = app;
