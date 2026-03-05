const Joi = require('joi');

const updateApprovalSchema = Joi.object({
  approval_status: Joi.string().valid('PENDING', 'APPROVED', 'REJECTED', 'HOLD').required(),
});

module.exports = { updateApprovalSchema };
