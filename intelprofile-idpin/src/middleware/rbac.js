const { error } = require('../utils/response');

/**
 * Role-Based Access Control
 * requireRoles(['IDPIN_SUPER_ADMIN', 'COMPANY_SUPER_ADMIN']) => user must have at least one of these roles
 * requireRoles(['IDPIN_SUPER_ADMIN'], { requireAll: true }) => user must have all (single role here)
 */
const requireRoles = (allowedRoles = [], options = {}) => {
  const { requireAll = false } = options;
  const normalizedAllowed = allowedRoles.map((r) => (typeof r === 'string' ? r.toUpperCase().replace(/\s+/g, '_') : r));

  return (req, res, next) => {
    if (!req.user) {
      return error(res, 'Authentication required.', 401);
    }
    const userRoles = (req.user.roles || []).map((r) => r.toUpperCase().replace(/\s+/g, '_'));

    if (requireAll) {
      const hasAll = normalizedAllowed.every((role) => userRoles.includes(role));
      if (!hasAll) {
        return error(res, 'Insufficient permissions.', 403);
      }
    } else {
      const hasAny = normalizedAllowed.some((role) => userRoles.includes(role));
      if (!hasAny) {
        return error(res, 'Insufficient permissions.', 403);
      }
    }
    next();
  };
};

/**
 * Require approval status APPROVED (e.g. for company staff to access features)
 */
const requireApproved = (req, res, next) => {
  if (!req.user) {
    return error(res, 'Authentication required.', 401);
  }
  if (req.user.approvalStatus !== 'APPROVED') {
    return error(res, 'Account pending approval.', 403);
  }
  next();
};

module.exports = { requireRoles, requireApproved };
