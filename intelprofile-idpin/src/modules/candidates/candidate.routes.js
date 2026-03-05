const express = require('express');
const router = express.Router();
const candidateController = require('./candidate.controller');
const { authenticate } = require('../../middleware/auth');
const { requireRoles, requireApproved } = require('../../middleware/rbac');
const validate = require('../../middleware/validate');
const asyncHandler = require('../../utils/asyncHandler');
const {
  candidateRegisterSchema,
  updateProfileSchema,
  educationSchema,
  experienceSchema,
  verificationSchema,
} = require('./validators');

// Candidate registration (can be called by admin or after user register)
router.post(
  '/',
  authenticate,
  validate(candidateRegisterSchema),
  asyncHandler(candidateController.register)
);

// Current candidate profile (candidate only)
router.get(
  '/me',
  authenticate,
  requireRoles(['CANDIDATE']),
  asyncHandler(candidateController.getMyProfile)
);

router.patch(
  '/me',
  authenticate,
  requireRoles(['CANDIDATE']),
  validate(updateProfileSchema),
  asyncHandler(candidateController.updateMyProfile)
);

router.post(
  '/me/education',
  authenticate,
  requireRoles(['CANDIDATE']),
  validate(educationSchema),
  asyncHandler(candidateController.addEducation)
);

router.post(
  '/me/experience',
  authenticate,
  requireRoles(['CANDIDATE']),
  validate(experienceSchema),
  asyncHandler(candidateController.addExperience)
);

router.post(
  '/me/verifications',
  authenticate,
  validate(verificationSchema),
  asyncHandler(candidateController.addVerification)
);

router.get(
  '/me/access-requests',
  authenticate,
  requireRoles(['CANDIDATE']),
  asyncHandler(candidateController.listMyAccessRequests)
);

router.patch(
  '/me/access-requests/:id',
  authenticate,
  requireRoles(['CANDIDATE']),
  asyncHandler(candidateController.respondAccessRequest)
);

// Search by ID or by candidate number (company staff with approval)
router.get(
  '/:id',
  authenticate,
  requireApproved,
  asyncHandler(candidateController.getById)
);

router.get(
  '/by-number/:candidateNumber',
  authenticate,
  requireApproved,
  asyncHandler(candidateController.getByNumber)
);

module.exports = router;
