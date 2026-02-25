/**
 * Admin Auth Routes
 */

const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const validate = require('../../utils/middleware/validation.middleware');
const { loginSchema } = require('./validators/auth.validator');
const { login, logout, getProfile } = require('./controllers/auth.controller');
const env = require('../../config/env');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'development' ? 50 : 10,
  message: { success: false, message: 'Too many login attempts. Try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
});

router.post('/login', loginLimiter, validate(loginSchema), login);
router.post('/logout', adminAuthGuard, logout);
router.get('/profile', adminAuthGuard, getProfile);

module.exports = router;
