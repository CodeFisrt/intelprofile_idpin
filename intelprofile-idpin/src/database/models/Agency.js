const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const Agency = sequelize.define('Agency', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  type: { type: DataTypes.ENUM('BVA', 'RA'), allowNull: false },
  code: { type: DataTypes.STRING(50) },
  email: { type: DataTypes.STRING(255) },
  phone: { type: DataTypes.STRING(50) },
  address: { type: DataTypes.TEXT },
  is_active: { type: DataTypes.TINYINT, defaultValue: 1 },
}, {
  tableName: 'agencies',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['type'] },
    { fields: ['email'] },
  ],
});

module.exports = Agency;
