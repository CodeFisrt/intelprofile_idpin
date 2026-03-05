const express = require('express');
const router = express.Router();
const companyController = require('./company.controller');
const { authenticate } = require('../../middleware/auth');
const { requireRoles, requireApproved } = require('../../middleware/rbac');
const asyncHandler = require('../../utils/asyncHandler');

router.post(
  '/',
  authenticate,
  requireRoles(['IDPIN_SUPER_ADMIN']),
  asyncHandler(companyController.create)
);

router.get(
  '/',
  authenticate,
  asyncHandler(companyController.list)
);

router.get(
  '/:id',
  authenticate,
  asyncHandler(companyController.getById)
);

router.post(
  '/access-request',
  authenticate,
  requireApproved,
  requireRoles(['COMPANY_SUPER_ADMIN', 'COMPANY_STAFF', 'CREATOR', 'APPROVER', 'VIEWER']),
  asyncHandler(companyController.requestAccess)
);

router.get(
  '/access-requests',
  authenticate,
  requireApproved,
  requireRoles(['COMPANY_SUPER_ADMIN', 'COMPANY_STAFF', 'CREATOR', 'APPROVER', 'VIEWER']),
  asyncHandler(companyController.listAccessRequests)
);

module.exports = router;
