const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../../config');
const { User, UserType, Role, UserRole, Company, Agency } = require('../../database/models');
const { success, error } = require('../../utils/response');
const { generateUUID } = require('../../utils/uuid');
const asyncHandler = require('../../utils/asyncHandler');

const SALT_ROUNDS = 10;

/**
 * POST /auth/register
 * Register: Company, BVA, RA, or Candidate
 */
const register = asyncHandler(async (req, res) => {
  const { email, password, user_type, company_id, agency_id, first_name, last_name, phone } = req.body;

  const existing = await User.findOne({ where: { email: email.toLowerCase() } });
  if (existing) {
    return error(res, 'Email already registered.', 400);
  }

  const userType = await UserType.findOne({ where: { name: user_type } });
  if (!userType) {
    return error(res, 'Invalid user type.', 400);
  }

  const roleName = getDefaultRoleForUserType(user_type);
  const role = await Role.findOne({ where: { name: roleName } });
  if (!role) {
    return error(res, 'Default role not found. Contact admin.', 500);
  }

  const userId = generateUUID();
  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);

  await User.create({
    id: userId,
    email: email.toLowerCase(),
    password_hash,
    user_type_id: userType.id,
    company_id: company_id || null,
    agency_id: agency_id || null,
    approval_status: 'PENDING',
    is_active: 1,
  });

  await UserRole.create({
    id: generateUUID(),
    user_id: userId,
    role_id: role.id,
  });

  const user = await User.findByPk(userId, {
    include: [
      { model: UserType, as: 'UserType', attributes: ['id', 'name'] },
      { model: Role, as: 'Roles', through: { attributes: [] }, attributes: ['id', 'name'] },
    ],
    attributes: { exclude: ['password_hash'] },
  });

  return success(res, {
    user: {
      id: user.id,
      email: user.email,
      user_type: user.UserType?.name,
      company_id: user.company_id,
      agency_id: user.agency_id,
      approval_status: user.approval_status,
      roles: (user.Roles || []).map((r) => r.name),
    },
    message: 'Registration successful. Pending admin approval.',
  }, 201);
});

function getDefaultRoleForUserType(userType) {
  const map = {
    COMPANY: 'COMPANY_STAFF',
    BVA: 'BVA_STAFF',
    RA: 'RA_STAFF',
    CANDIDATE: 'CANDIDATE',
  };
  return map[userType] || 'CANDIDATE';
}

/**
 * POST /auth/login
 * Login with email/password; returns JWT
 */
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({
    where: { email: email.toLowerCase() },
    include: [
      { model: UserType, as: 'UserType', attributes: ['id', 'name'] },
      { model: Role, as: 'Roles', through: { attributes: [] }, attributes: ['id', 'name'] },
    ],
  });
  if (!user) {
    return error(res, 'Invalid email or password.', 401);
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return error(res, 'Invalid email or password.', 401);
  }

  if (!user.is_active) {
    return error(res, 'Account is deactivated.', 403);
  }

  await user.update({ last_login_at: new Date() });

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );

  return success(res, {
    token,
    expiresIn: config.jwt.expiresIn,
    user: {
      id: user.id,
      email: user.email,
      user_type: user.UserType?.name,
      company_id: user.company_id,
      agency_id: user.agency_id,
      approval_status: user.approval_status,
      roles: (user.Roles || []).map((r) => r.name),
    },
  });
});

/**
 * GET /auth/me
 * Current user profile (requires auth)
 */
const me = asyncHandler(async (req, res) => {
  return success(res, { user: req.user });
});

module.exports = { register, login, me };
