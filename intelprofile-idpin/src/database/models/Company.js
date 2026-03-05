const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const Company = sequelize.define('Company', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  code: { type: DataTypes.STRING(50) },
  email: { type: DataTypes.STRING(255) },
  phone: { type: DataTypes.STRING(50) },
  address: { type: DataTypes.TEXT },
  is_active: { type: DataTypes.TINYINT, defaultValue: 1 },
}, {
  tableName: 'companies',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['name'] },
    { fields: ['email'] },
  ],
});

module.exports = Company;
