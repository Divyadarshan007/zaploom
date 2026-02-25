/**
 * Admin About Routes
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const { getAbout, updateAbout } = require('./controllers/about.controller');

router.get('/', adminAuthGuard, getAbout);
router.put('/', adminAuthGuard, updateAbout);

module.exports = router;
