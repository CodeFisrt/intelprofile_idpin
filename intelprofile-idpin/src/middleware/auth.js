const jwt = require('jsonwebtoken');
const config = require('../config');
const { User, Role } = require('../database/models');
const { error } = require('../utils/response');

/**
 * JWT Authentication Middleware
 * Expects: Authorization: Bearer <token>
 * Attaches req.user (id, email, userTypeId, companyId, agencyId, roles[])
 */
const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return error(res, 'Access denied. No token provided.', 401);
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, config.jwt.secret);

    const user = await User.findByPk(decoded.userId, {
      include: [{ model: Role, as: 'Roles', through: { attributes: [] }, attributes: ['id', 'name'] }],
      attributes: { exclude: ['password_hash'] },
    });
    if (!user) {
      return error(res, 'User not found.', 401);
    }
    if (!user.is_active) {
      return error(res, 'Account is deactivated.', 403);
    }
    req.user = {
      id: user.id,
      email: user.email,
      userTypeId: user.user_type_id,
      companyId: user.company_id,
      agencyId: user.agency_id,
      approvalStatus: user.approval_status,
      roles: (user.Roles || []).map((r) => r.name),
    };
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return error(res, 'Token expired.', 401);
    }
    if (err.name === 'JsonWebTokenError') {
      return error(res, 'Invalid token.', 401);
    }
    next(err);
  }
};

/**
 * Optional auth: attach user if token present, else continue without user
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, config.jwt.secret);
    const user = await User.findByPk(decoded.userId, {
      include: [{ model: Role, as: 'Roles', through: { attributes: [] }, attributes: ['id', 'name'] }],
      attributes: { exclude: ['password_hash'] },
    });
    if (user && user.is_active) {
      req.user = {
        id: user.id,
        email: user.email,
        userTypeId: user.user_type_id,
        companyId: user.company_id,
        agencyId: user.agency_id,
        approvalStatus: user.approval_status,
        roles: (user.Roles || []).map((r) => r.name),
      };
    }
    next();
  } catch {
    next();
  }
};

module.exports = { authenticate, optionalAuth };
