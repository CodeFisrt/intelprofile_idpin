const express = require('express');
const router = express.Router();
const interviewController = require('./interview.controller');
const { authenticate } = require('../../middleware/auth');
const { requireRoles, requireApproved } = require('../../middleware/rbac');
const { uploadVideo } = require('../../middleware/upload');
const asyncHandler = require('../../utils/asyncHandler');

router.post(
  '/questions',
  authenticate,
  requireApproved,
  requireRoles(['COMPANY_SUPER_ADMIN', 'CREATOR', 'APPROVER']),
  asyncHandler(interviewController.addQuestion)
);

router.get(
  '/questions',
  authenticate,
  asyncHandler(interviewController.listQuestions)
);

router.post(
  '/responses/:questionId/video',
  authenticate,
  requireRoles(['CANDIDATE']),
  uploadVideo.single('video'),
  asyncHandler(interviewController.uploadResponseVideo)
);

router.get(
  '/responses',
  authenticate,
  asyncHandler(interviewController.listResponses)
);

module.exports = router;
