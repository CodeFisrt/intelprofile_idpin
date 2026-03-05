const express = require('express');
const router = express.Router();
const userController = require('./user.controller');
const validate = require('../../middleware/validate');
const { authenticate } = require('../../middleware/auth');
const { requireRoles } = require('../../middleware/rbac');
const asyncHandler = require('../../utils/asyncHandler');
const { updateApprovalSchema } = require('./validators');

router.get('/', authenticate, requireRoles(['IDPIN_SUPER_ADMIN']), asyncHandler(userController.list));
router.patch('/:id/approval', authenticate, requireRoles(['IDPIN_SUPER_ADMIN']), validate(updateApprovalSchema), asyncHandler(userController.updateApproval));

module.exports = router;
