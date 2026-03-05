const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const QrCode = sequelize.define('QrCode', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  candidate_id: { type: DataTypes.CHAR(36), allowNull: false },
  file_path: { type: DataTypes.STRING(500), allowNull: false },
}, {
  tableName: 'qr_codes',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [{ fields: ['candidate_id'] }],
});

module.exports = QrCode;
