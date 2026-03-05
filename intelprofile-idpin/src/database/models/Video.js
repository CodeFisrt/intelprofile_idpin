const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const Video = sequelize.define('Video', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  interview_response_id: { type: DataTypes.CHAR(36) },
  file_path: { type: DataTypes.STRING(500), allowNull: false },
}, {
  tableName: 'videos',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [{ fields: ['interview_response_id'] }],
});

module.exports = Video;
