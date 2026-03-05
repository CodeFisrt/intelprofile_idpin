const Joi = require('joi');

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required(),
  user_type: Joi.string().valid('COMPANY', 'BVA', 'RA', 'CANDIDATE').required(),
  company_id: Joi.string().uuid().optional().allow(null),
  agency_id: Joi.string().uuid().optional().allow(null),
  // Candidate-specific (optional at register)
  first_name: Joi.string().max(100).optional(),
  last_name: Joi.string().max(100).optional(),
  phone: Joi.string().max(50).optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };
