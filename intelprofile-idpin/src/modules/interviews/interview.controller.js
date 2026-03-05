const path = require('path');
const {
  InterviewQuestion,
  InterviewResponse,
  Video,
  AccessRequest,
  Candidate,
} = require('../../database/models');
const config = require('../../config');
const { success, error } = require('../../utils/response');
const { generateUUID } = require('../../utils/uuid');
const asyncHandler = require('../../utils/asyncHandler');

/**
 * POST /interviews/questions
 * Company adds interview question(s)
 */
const addQuestion = asyncHandler(async (req, res) => {
  const { company_id, access_request_id, question_text, sort_order } = req.body;
  const companyId = company_id || req.user.companyId;
  if (!companyId) return error(res, 'Company required.', 400);

  const q = await InterviewQuestion.create({
    id: generateUUID(),
    company_id: companyId,
    access_request_id: access_request_id || null,
    question_text: question_text || req.body.question_text,
    sort_order: sort_order != null ? sort_order : 0,
    is_active: 1,
  });
  return success(res, { question: q }, 201);
});

/**
 * GET /interviews/questions
 * List questions (by company or access_request)
 */
const listQuestions = asyncHandler(async (req, res) => {
  const { company_id, access_request_id } = req.query;
  const where = {};
  if (company_id) where.company_id = company_id;
  else if (req.user?.companyId) where.company_id = req.user.companyId;
  if (access_request_id) where.access_request_id = access_request_id;

  const questions = await InterviewQuestion.findAll({
    where: Object.keys(where).length ? where : {},
    order: [['sort_order', 'ASC'], ['created_at', 'ASC']],
  });
  return success(res, { questions });
});

/**
 * POST /interviews/responses/:questionId/video
 * Candidate uploads video for a question (multipart; store file path)
 */
const uploadResponseVideo = asyncHandler(async (req, res) => {
  const { questionId } = req.params;
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (!candidate) return error(res, 'Candidate profile not found.', 404);

  const question = await InterviewQuestion.findByPk(questionId);
  if (!question) return error(res, 'Question not found.', 404);

  const file = req.file;
  if (!file) return error(res, 'No video file uploaded.', 400);

  const relativePath = path.join(config.upload.videoPath, file.filename).replace(/\\/g, '/');

  let response = await InterviewResponse.findOne({
    where: { interview_question_id: questionId, candidate_id: candidate.id },
  });
  if (!response) {
    response = await InterviewResponse.create({
      id: generateUUID(),
      interview_question_id: questionId,
      candidate_id: candidate.id,
      video_path: relativePath,
      interview_status: 'COMPLETED',
    });
  } else {
    await response.update({ video_path: relativePath, interview_status: 'COMPLETED' });
  }

  let videoRecord = await Video.findOne({ where: { interview_response_id: response.id } });
  if (videoRecord) {
    await videoRecord.update({ file_path: relativePath });
  } else {
    videoRecord = await Video.create({
      id: generateUUID(),
      interview_response_id: response.id,
      file_path: relativePath,
    });
  }

  return success(res, { response: { id: response.id, video_path: relativePath, interview_status: 'COMPLETED' } });
});

/**
 * GET /interviews/responses
 * List responses (candidate: own; company: by access)
 */
const listResponses = asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (candidate) {
    const responses = await InterviewResponse.findAll({
      where: { candidate_id: candidate.id },
      include: [{ model: InterviewQuestion, as: 'InterviewQuestion', attributes: ['id', 'question_text', 'sort_order'] }],
    });
    return success(res, { responses });
  }
  return success(res, { responses: [] });
});

module.exports = { addQuestion, listQuestions, uploadResponseVideo, listResponses };
