/**
 * Admin Routes Index
 * Aggregates all admin routes
 */

const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const blogRoutes = require('./blog.routes');
const testimonialRoutes = require('./testimonial.routes');
const pageRoutes = require('./page.routes');
const serviceRoutes = require('./service.routes');
const portfolioRoutes = require('./portfolio.routes');
const aboutRoutes = require('./about.routes');
const contactRoutes = require('./contact.routes');
const settingsRoutes = require('./settings.routes');
const teamRoutes = require('./team.routes');

router.use('/auth', authRoutes);
router.use('/blog', blogRoutes);
router.use('/testimonial', testimonialRoutes);
router.use('/page', pageRoutes);
router.use('/service', serviceRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/about', aboutRoutes);
router.use('/contact', contactRoutes);
router.use('/settings', settingsRoutes);
router.use('/team', teamRoutes);

module.exports = router;
