const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const CandidateVerification = sequelize.define('CandidateVerification', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  candidate_id: { type: DataTypes.CHAR(36), allowNull: false },
  verification_type: { type: DataTypes.STRING(100), allowNull: false },
  status: {
    type: DataTypes.ENUM('PENDING', 'VERIFIED', 'FAILED'),
    defaultValue: 'PENDING',
  },
  verification_date: { type: DataTypes.DATEONLY },
  rating: { type: DataTypes.TINYINT.UNSIGNED }, // 1-10
  remarks: { type: DataTypes.TEXT },
}, {
  tableName: 'candidate_verifications',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['candidate_id'] },
    { fields: ['status'] },
  ],
});

module.exports = CandidateVerification;
