/**
 * Common Routes Index
 * Aggregates all common routes (public + upload)
 */

const express = require('express');
const router = express.Router();

const publicRoutes = require('./public.routes');
const uploadRoutes = require('./upload.routes');

router.use('/public', publicRoutes);
router.use('/upload', uploadRoutes);

module.exports = router;
