const express = require('express');
const authRoutes = require('../modules/auth/auth.routes');
const userRoutes = require('../modules/users/user.routes');
const candidateRoutes = require('../modules/candidates/candidate.routes');
const companyRoutes = require('../modules/companies/company.routes');
const interviewRoutes = require('../modules/interviews/interview.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/candidates', candidateRoutes);
router.use('/companies', companyRoutes);
router.use('/interviews', interviewRoutes);

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'IntelProfile IDPIN API' });
});

module.exports = router;
