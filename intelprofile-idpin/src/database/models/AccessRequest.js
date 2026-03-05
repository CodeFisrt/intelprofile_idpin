const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const AccessRequest = sequelize.define('AccessRequest', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  company_id: { type: DataTypes.CHAR(36), allowNull: false },
  candidate_id: { type: DataTypes.CHAR(36), allowNull: false },
  requested_by_user_id: { type: DataTypes.CHAR(36), allowNull: false },
  status: {
    type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED'),
    defaultValue: 'PENDING',
  },
  approved_by_candidate_id: { type: DataTypes.CHAR(36) },
}, {
  tableName: 'access_requests',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['company_id'] },
    { fields: ['candidate_id'] },
    { fields: ['status'] },
  ],
});

module.exports = AccessRequest;
