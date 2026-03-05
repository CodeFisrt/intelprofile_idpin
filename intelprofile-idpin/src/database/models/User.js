const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const User = sequelize.define('User', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  email: { type: DataTypes.STRING(255), allowNull: false },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  user_type_id: { type: DataTypes.CHAR(36), allowNull: false },
  company_id: { type: DataTypes.CHAR(36) },
  agency_id: { type: DataTypes.CHAR(36) },
  approval_status: {
    type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED', 'HOLD'),
    defaultValue: 'PENDING',
  },
  is_active: { type: DataTypes.TINYINT, defaultValue: 1 },
  last_login_at: { type: DataTypes.DATE },
}, {
  tableName: 'users',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['email'] },
    { fields: ['company_id'] },
    { fields: ['approval_status'] },
  ],
});

module.exports = User;
