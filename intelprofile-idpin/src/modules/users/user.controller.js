const { User, UserType, Role, UserRole } = require('../../database/models');
const { success, error } = require('../../utils/response');
const asyncHandler = require('../../utils/asyncHandler');
const { requireRoles } = require('../../middleware/rbac');

/**
 * GET /users
 * List users (IDPIN Super Admin only for MVP)
 */
const list = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, approval_status, user_type } = req.query;
  const offset = (Math.max(1, parseInt(page, 10)) - 1) * Math.min(100, Math.max(1, parseInt(limit, 10)));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));

  const where = {};
  if (approval_status) where.approval_status = approval_status;
  if (user_type) where.user_type_id = (await UserType.findOne({ where: { name: user_type } }))?.id;

  const { count, rows } = await User.findAndCountAll({
    where,
    include: [
      { model: UserType, as: 'UserType', attributes: ['id', 'name'] },
      { model: Role, as: 'Roles', through: { attributes: [] }, attributes: ['id', 'name'] },
    ],
    attributes: { exclude: ['password_hash'] },
    limit: limitNum,
    offset,
    order: [['created_at', 'DESC']],
  });

  return success(res, { users: rows, total: count, page: parseInt(page, 10), limit: limitNum });
});

/**
 * PATCH /users/:id/approval
 * Super Admin: set approval_status (PENDING, APPROVED, REJECTED, HOLD)
 */
const updateApproval = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { approval_status } = req.body;
  const valid = ['PENDING', 'APPROVED', 'REJECTED', 'HOLD'].includes(approval_status);
  if (!valid) {
    return error(res, 'Invalid approval_status.', 400);
  }

  const user = await User.findByPk(id);
  if (!user) {
    return error(res, 'User not found.', 404);
  }

  await user.update({ approval_status });
  return success(res, { id: user.id, approval_status: user.approval_status });
});

module.exports = { list, updateApproval };
