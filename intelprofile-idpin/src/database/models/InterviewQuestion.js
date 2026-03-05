const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const InterviewQuestion = sequelize.define('InterviewQuestion', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  company_id: { type: DataTypes.CHAR(36), allowNull: false },
  access_request_id: { type: DataTypes.CHAR(36) },
  question_text: { type: DataTypes.TEXT, allowNull: false },
  sort_order: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0 },
  is_active: { type: DataTypes.TINYINT, defaultValue: 1 },
}, {
  tableName: 'interview_questions',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['company_id'] },
    { fields: ['access_request_id'] },
  ],
});

module.exports = InterviewQuestion;
