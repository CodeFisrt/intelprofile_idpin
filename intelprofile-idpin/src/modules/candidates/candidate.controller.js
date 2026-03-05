const {
  Candidate,
  User,
  QrCode,
  Company,
  CandidateEducation,
  CandidateExperience,
  CandidateVerification,
  AccessRequest,
} = require('../../database/models');
const { success, error } = require('../../utils/response');
const { generateUUID } = require('../../utils/uuid');
const asyncHandler = require('../../utils/asyncHandler');
const candidateService = require('./candidate.service');

/**
 * POST /candidates
 * Candidate registration: create candidate, generate candidate_number, generate QR, store path
 */
const register = asyncHandler(async (req, res) => {
  const { user_id, first_name, last_name, phone, date_of_birth, address, reference_name, reference_contact } = req.body;

  const existingCandidate = await Candidate.findOne({ where: { user_id } });
  if (existingCandidate) {
    return error(res, 'Candidate profile already exists for this user.', 400);
  }

  const user = await User.findByPk(user_id);
  if (!user) {
    return error(res, 'User not found.', 404);
  }

  const candidateNumber = await candidateService.getNextCandidateNumber();
  const candidateId = generateUUID();

  const candidate = await Candidate.create({
    id: candidateId,
    user_id,
    candidate_number: candidateNumber,
    first_name,
    last_name,
    phone: phone || null,
    date_of_birth: date_of_birth || null,
    address: address || null,
    reference_name: reference_name || null,
    reference_contact: reference_contact || null,
    registration_status: 'PENDING',
  });

  const qrFilePath = await candidateService.generateQRCodeImage(candidate.id, candidateNumber);
  await QrCode.create({
    id: generateUUID(),
    candidate_id: candidate.id,
    file_path: qrFilePath,
  });

  const withQr = await Candidate.findByPk(candidate.id, {
    include: [{ model: QrCode, as: 'QrCode', attributes: ['id', 'file_path'] }],
  });

  return success(res, {
    candidate: {
      id: withQr.id,
      candidate_number: withQr.candidate_number,
      first_name: withQr.first_name,
      last_name: withQr.last_name,
      qr_code_path: withQr.QrCode?.file_path,
      registration_status: withQr.registration_status,
    },
  }, 201);
});

/**
 * GET /candidates/me
 * Current user's candidate profile (full)
 */
const getMyProfile = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const candidate = await Candidate.findOne({
    where: { user_id: userId },
    include: [
      { model: QrCode, as: 'QrCode', attributes: ['id', 'file_path'] },
      { model: CandidateEducation, as: 'CandidateEducations' },
      { model: CandidateExperience, as: 'CandidateExperiences' },
      { model: CandidateVerification, as: 'CandidateVerifications' },
    ],
  });
  if (!candidate) {
    return error(res, 'Candidate profile not found.', 404);
  }
  return success(res, { candidate });
});

/**
 * GET /candidates/:id
 * Get candidate by ID (for company with access)
 */
const getById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const candidate = await Candidate.findByPk(id, {
    include: [
      { model: QrCode, as: 'QrCode', attributes: ['id', 'file_path'] },
      { model: CandidateEducation, as: 'CandidateEducations' },
      { model: CandidateExperience, as: 'CandidateExperiences' },
      { model: CandidateVerification, as: 'CandidateVerifications' },
    ],
  });
  if (!candidate) {
    return error(res, 'Candidate not found.', 404);
  }
  return success(res, { candidate });
});

/**
 * GET /candidates/by-number/:candidateNumber
 * Search by unique candidate number (e.g. IDP-000001-2026)
 */
const getByNumber = asyncHandler(async (req, res) => {
  const { candidateNumber } = req.params;
  const candidate = await Candidate.findOne({
    where: { candidate_number: candidateNumber },
    include: [{ model: QrCode, as: 'QrCode', attributes: ['id', 'file_path'] }],
    attributes: ['id', 'candidate_number', 'first_name', 'last_name', 'registration_status'],
  });
  if (!candidate) {
    return error(res, 'Candidate not found.', 404);
  }
  return success(res, { candidate });
});

/**
 * PATCH /candidates/me
 * Update own candidate profile
 */
const updateMyProfile = asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (!candidate) {
    return error(res, 'Candidate profile not found.', 404);
  }
  const allowed = ['first_name', 'last_name', 'phone', 'date_of_birth', 'address', 'reference_name', 'reference_contact'];
  const updates = {};
  allowed.forEach((k) => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
  await candidate.update(updates);
  return success(res, { candidate });
});

/**
 * POST /candidates/me/education
 * Add education row
 */
const addEducation = asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (!candidate) return error(res, 'Candidate profile not found.', 404);
  const { institution, degree, field_of_study, start_date, end_date } = req.body;
  const edu = await CandidateEducation.create({
    id: generateUUID(),
    candidate_id: candidate.id,
    institution,
    degree: degree || null,
    field_of_study: field_of_study || null,
    start_date: start_date || null,
    end_date: end_date || null,
  });
  return success(res, { education: edu }, 201);
});

/**
 * POST /candidates/me/experience
 * Add experience row
 */
const addExperience = asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (!candidate) return error(res, 'Candidate profile not found.', 404);
  const { company_name, job_title, start_date, end_date, description } = req.body;
  const exp = await CandidateExperience.create({
    id: generateUUID(),
    candidate_id: candidate.id,
    company_name,
    job_title: job_title || null,
    start_date: start_date || null,
    end_date: end_date || null,
    description: description || null,
  });
  return success(res, { experience: exp }, 201);
});

/**
 * POST /candidates/me/verifications
 * Add verification (or admin adds)
 */
const addVerification = asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (!candidate) return error(res, 'Candidate profile not found.', 404);
  const { verification_type, status, verification_date, rating, remarks } = req.body;
  const ver = await CandidateVerification.create({
    id: generateUUID(),
    candidate_id: candidate.id,
    verification_type,
    status: status || 'PENDING',
    verification_date: verification_date || null,
    rating: rating || null,
    remarks: remarks || null,
  });
  return success(res, { verification: ver }, 201);
});

/**
 * GET /candidates/me/access-requests
 * List access requests for my profile (candidate approves/rejects)
 */
const listMyAccessRequests = asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (!candidate) return error(res, 'Candidate profile not found.', 404);
  const requests = await AccessRequest.findAll({
    where: { candidate_id: candidate.id },
    include: [{ model: Company, as: 'Company', attributes: ['id', 'name', 'email'] }],
    order: [['created_at', 'DESC']],
  });
  return success(res, { access_requests: requests });
});

/**
 * PATCH /candidates/me/access-requests/:id
 * Candidate approves or rejects profile access request
 */
const respondAccessRequest = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // APPROVED | REJECTED
  if (!['APPROVED', 'REJECTED'].includes(status)) {
    return error(res, 'Invalid status. Use APPROVED or REJECTED.', 400);
  }
  const candidate = await Candidate.findOne({ where: { user_id: req.user.id } });
  if (!candidate) return error(res, 'Candidate profile not found.', 404);
  const accessRequest = await AccessRequest.findOne({
    where: { id, candidate_id: candidate.id },
  });
  if (!accessRequest) return error(res, 'Access request not found.', 404);
  if (accessRequest.status !== 'PENDING') {
    return error(res, 'Access request already responded.', 400);
  }
  await accessRequest.update({ status, approved_by_candidate_id: candidate.id });
  return success(res, { access_request: accessRequest });
});

module.exports = {
  register,
  getMyProfile,
  getById,
  getByNumber,
  updateMyProfile,
  addEducation,
  addExperience,
  addVerification,
  listMyAccessRequests,
  respondAccessRequest,
};
