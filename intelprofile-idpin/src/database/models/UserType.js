const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const UserType = sequelize.define('UserType', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  description: { type: DataTypes.STRING(255) },
}, {
  tableName: 'user_types',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

module.exports = UserType;
