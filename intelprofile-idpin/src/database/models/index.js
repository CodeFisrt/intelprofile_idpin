const { sequelize } = require('../connection');
const UserType = require('./UserType');
const Role = require('./Role');
const User = require('./User');
const UserRole = require('./UserRole');
const Company = require('./Company');
const Agency = require('./Agency');
const Candidate = require('./Candidate');
const QrCode = require('./QrCode');
const CandidateEducation = require('./CandidateEducation');
const CandidateExperience = require('./CandidateExperience');
const CandidateVerification = require('./CandidateVerification');
const AccessRequest = require('./AccessRequest');
const InterviewQuestion = require('./InterviewQuestion');
const InterviewResponse = require('./InterviewResponse');
const Video = require('./Video');

// Associations
User.belongsTo(UserType, { foreignKey: 'user_type_id' });
UserType.hasMany(User, { foreignKey: 'user_type_id' });

User.belongsTo(Company, { foreignKey: 'company_id' });
Company.hasMany(User, { foreignKey: 'company_id' });

User.belongsTo(Agency, { foreignKey: 'agency_id' });
Agency.hasMany(User, { foreignKey: 'agency_id' });

User.belongsToMany(Role, { through: UserRole, foreignKey: 'user_id', otherKey: 'role_id' });
Role.belongsToMany(User, { through: UserRole, foreignKey: 'role_id', otherKey: 'user_id' });

Candidate.belongsTo(User, { foreignKey: 'user_id' });
User.hasOne(Candidate, { foreignKey: 'user_id' });

QrCode.belongsTo(Candidate, { foreignKey: 'candidate_id' });
Candidate.hasOne(QrCode, { foreignKey: 'candidate_id' });

CandidateEducation.belongsTo(Candidate, { foreignKey: 'candidate_id' });
Candidate.hasMany(CandidateEducation, { foreignKey: 'candidate_id' });

CandidateExperience.belongsTo(Candidate, { foreignKey: 'candidate_id' });
Candidate.hasMany(CandidateExperience, { foreignKey: 'candidate_id' });

CandidateVerification.belongsTo(Candidate, { foreignKey: 'candidate_id' });
Candidate.hasMany(CandidateVerification, { foreignKey: 'candidate_id' });

AccessRequest.belongsTo(Company, { foreignKey: 'company_id' });
Company.hasMany(AccessRequest, { foreignKey: 'company_id' });
AccessRequest.belongsTo(Candidate, { foreignKey: 'candidate_id' });
Candidate.hasMany(AccessRequest, { foreignKey: 'candidate_id' });
AccessRequest.belongsTo(User, { foreignKey: 'requested_by_user_id' });

InterviewQuestion.belongsTo(Company, { foreignKey: 'company_id' });
Company.hasMany(InterviewQuestion, { foreignKey: 'company_id' });
InterviewQuestion.belongsTo(AccessRequest, { foreignKey: 'access_request_id' });

InterviewResponse.belongsTo(InterviewQuestion, { foreignKey: 'interview_question_id' });
InterviewQuestion.hasMany(InterviewResponse, { foreignKey: 'interview_question_id' });
InterviewResponse.belongsTo(Candidate, { foreignKey: 'candidate_id' });
Candidate.hasMany(InterviewResponse, { foreignKey: 'candidate_id' });

Video.belongsTo(InterviewResponse, { foreignKey: 'interview_response_id' });
InterviewResponse.hasOne(Video, { foreignKey: 'interview_response_id' });

module.exports = {
  sequelize,
  UserType,
  Role,
  User,
  UserRole,
  Company,
  Agency,
  Candidate,
  QrCode,
  CandidateEducation,
  CandidateExperience,
  CandidateVerification,
  AccessRequest,
  InterviewQuestion,
  InterviewResponse,
  Video,
};
