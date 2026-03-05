const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const CandidateExperience = sequelize.define('CandidateExperience', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  candidate_id: { type: DataTypes.CHAR(36), allowNull: false },
  company_name: { type: DataTypes.STRING(255), allowNull: false },
  job_title: { type: DataTypes.STRING(150) },
  start_date: { type: DataTypes.DATEONLY },
  end_date: { type: DataTypes.DATEONLY },
  description: { type: DataTypes.TEXT },
}, {
  tableName: 'candidate_experience',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [{ fields: ['candidate_id'] }],
});

module.exports = CandidateExperience;
