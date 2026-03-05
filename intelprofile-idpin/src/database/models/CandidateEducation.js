const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const CandidateEducation = sequelize.define('CandidateEducation', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  candidate_id: { type: DataTypes.CHAR(36), allowNull: false },
  institution: { type: DataTypes.STRING(255), allowNull: false },
  degree: { type: DataTypes.STRING(100) },
  field_of_study: { type: DataTypes.STRING(150) },
  start_date: { type: DataTypes.DATEONLY },
  end_date: { type: DataTypes.DATEONLY },
}, {
  tableName: 'candidate_education',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [{ fields: ['candidate_id'] }],
});

module.exports = CandidateEducation;
