const { Company, AccessRequest, Candidate, User } = require('../../database/models');
const { success, error } = require('../../utils/response');
const { generateUUID } = require('../../utils/uuid');
const asyncHandler = require('../../utils/asyncHandler');

/**
 * POST /companies
 * Create company (IDPIN Super Admin)
 */
const create = asyncHandler(async (req, res) => {
  const { name, code, email, phone, address } = req.body;
  const company = await Company.create({
    id: generateUUID(),
    name,
    code: code || null,
    email: email || null,
    phone: phone || null,
    address: address || null,
    is_active: 1,
  });
  return success(res, { company }, 201);
});

/**
 * GET /companies
 * List companies
 */
const list = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (Math.max(1, parseInt(page, 10)) - 1) * Math.min(100, Math.max(1, parseInt(limit, 10)));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));
  const { count, rows } = await Company.findAndCountAll({
    where: { is_active: 1 },
    limit: limitNum,
    offset,
    order: [['name', 'ASC']],
  });
  return success(res, { companies: rows, total: count, page: parseInt(page, 10), limit: limitNum });
});

/**
 * GET /companies/:id
 */
const getById = asyncHandler(async (req, res) => {
  const company = await Company.findByPk(req.params.id);
  if (!company) return error(res, 'Company not found.', 404);
  return success(res, { company });
});

/**
 * POST /companies/access-request
 * Request profile access to a candidate (by candidate_number or after QR scan - candidate_id)
 */
const requestAccess = asyncHandler(async (req, res) => {
  const { candidate_id, candidate_number } = req.body;
  const companyId = req.user.companyId;
  if (!companyId) return error(res, 'Company context required.', 400);

  let candidate;
  if (candidate_id) {
    candidate = await Candidate.findByPk(candidate_id);
  } else if (candidate_number) {
    candidate = await Candidate.findOne({ where: { candidate_number } });
  } else {
    return error(res, 'Provide candidate_id or candidate_number.', 400);
  }
  if (!candidate) return error(res, 'Candidate not found.', 404);

  const existing = await AccessRequest.findOne({
    where: { company_id: companyId, candidate_id: candidate.id, status: 'PENDING' },
  });
  if (existing) return error(res, 'Access request already pending.', 400);

  const accessRequest = await AccessRequest.create({
    id: generateUUID(),
    company_id: companyId,
    candidate_id: candidate.id,
    requested_by_user_id: req.user.id,
    status: 'PENDING',
  });
  return success(res, { access_request: accessRequest }, 201);
});

/**
 * GET /companies/access-requests
 * List access requests for my company
 */
const listAccessRequests = asyncHandler(async (req, res) => {
  const companyId = req.user.companyId;
  if (!companyId) return error(res, 'Company context required.', 400);
  const requests = await AccessRequest.findAll({
    where: { company_id: companyId },
    include: [
      { model: Candidate, as: 'Candidate', attributes: ['id', 'candidate_number', 'first_name', 'last_name'] },
    ],
    order: [['created_at', 'DESC']],
  });
  return success(res, { access_requests: requests });
});

module.exports = { create, list, getById, requestAccess, listAccessRequests };
