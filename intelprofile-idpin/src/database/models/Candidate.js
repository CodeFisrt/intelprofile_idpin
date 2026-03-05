const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const Candidate = sequelize.define('Candidate', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  user_id: { type: DataTypes.CHAR(36), allowNull: false },
  candidate_number: { type: DataTypes.STRING(30), allowNull: false, unique: true },
  first_name: { type: DataTypes.STRING(100), allowNull: false },
  last_name: { type: DataTypes.STRING(100), allowNull: false },
  phone: { type: DataTypes.STRING(50) },
  date_of_birth: { type: DataTypes.DATEONLY },
  address: { type: DataTypes.TEXT },
  reference_name: { type: DataTypes.STRING(255) },
  reference_contact: { type: DataTypes.STRING(100) },
  registration_status: {
    type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED', 'HOLD'),
    defaultValue: 'PENDING',
  },
}, {
  tableName: 'candidates',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['candidate_number'] },
    { fields: ['user_id'] },
    { fields: ['registration_status'] },
  ],
});

module.exports = Candidate;
