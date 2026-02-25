/**
 * Admin SiteSettings Routes
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const { getSettings, updateSettings } = require('./controllers/settings.controller');

router.get('/', adminAuthGuard, getSettings);
router.put('/', adminAuthGuard, updateSettings);

module.exports = router;
