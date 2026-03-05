const { DataTypes } = require('sequelize');
const { sequelize } = require('../connection');

const InterviewResponse = sequelize.define('InterviewResponse', {
  id: { type: DataTypes.CHAR(36), primaryKey: true },
  interview_question_id: { type: DataTypes.CHAR(36), allowNull: false },
  candidate_id: { type: DataTypes.CHAR(36), allowNull: false },
  video_path: { type: DataTypes.STRING(500) },
  interview_status: {
    type: DataTypes.ENUM('REQUESTED', 'COMPLETED'),
    defaultValue: 'REQUESTED',
  },
}, {
  tableName: 'interview_responses',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    { fields: ['candidate_id'] },
    { fields: ['interview_question_id'] },
  ],
});

module.exports = InterviewResponse;
