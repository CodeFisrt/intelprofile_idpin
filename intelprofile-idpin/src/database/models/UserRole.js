const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const UserRole = sequelize.define('UserRole', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  user_id: { type: DataTypes.CHAR(36), allowNull: false },
  role_id: { type: DataTypes.CHAR(36), allowNull: false },
}, {
  tableName: 'user_roles',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { unique: true, fields: ['user_id', 'role_id'] },
    { fields: ['user_id'] },
    { fields: ['role_id'] },
  ],
});

module.exports = UserRole;
