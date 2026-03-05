const Joi = require('joi');

const candidateRegisterSchema = Joi.object({
  user_id: Joi.string().uuid().required(),
  first_name: Joi.string().max(100).required(),
  last_name: Joi.string().max(100).required(),
  phone: Joi.string().max(50).optional().allow(''),
  date_of_birth: Joi.date().iso().optional().allow(null),
  address: Joi.string().optional().allow(''),
  reference_name: Joi.string().max(255).optional().allow(''),
  reference_contact: Joi.string().max(100).optional().allow(''),
});

const educationSchema = Joi.object({
  institution: Joi.string().max(255).required(),
  degree: Joi.string().max(100).optional(),
  field_of_study: Joi.string().max(150).optional(),
  start_date: Joi.date().iso().optional(),
  end_date: Joi.date().iso().optional(),
});

const experienceSchema = Joi.object({
  company_name: Joi.string().max(255).required(),
  job_title: Joi.string().max(150).optional(),
  start_date: Joi.date().iso().optional(),
  end_date: Joi.date().iso().optional(),
  description: Joi.string().optional(),
});

const verificationSchema = Joi.object({
  verification_type: Joi.string().max(100).required(),
  status: Joi.string().valid('PENDING', 'VERIFIED', 'FAILED').optional(),
  verification_date: Joi.date().iso().optional(),
  rating: Joi.number().integer().min(1).max(10).optional(),
  remarks: Joi.string().optional(),
});

const updateProfileSchema = Joi.object({
  first_name: Joi.string().max(100).optional(),
  last_name: Joi.string().max(100).optional(),
  phone: Joi.string().max(50).optional(),
  date_of_birth: Joi.date().iso().optional().allow(null),
  address: Joi.string().optional(),
  reference_name: Joi.string().max(255).optional(),
  reference_contact: Joi.string().max(100).optional(),
});

module.exports = {
  candidateRegisterSchema,
  educationSchema,
  experienceSchema,
  verificationSchema,
  updateProfileSchema,
};
