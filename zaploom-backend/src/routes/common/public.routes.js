/**
 * Public Routes - view only, no auth
 */

const express = require('express');
const router = express.Router();
const {
  getPublishedBlogs,
  getPublishedBlogBySlug,
  getActiveTestimonials,
  getPublishedPages,
  getPublishedPageBySlug,
  getActiveServices,
  getActivePortfolios,
  getPortfolioById,
  getAboutData,
  getActiveTeam,
  submitContactForm,
  getSiteSettings,
} = require('./controllers/public.controller');

router.get('/blogs', getPublishedBlogs);
router.get('/blogs/:slug', getPublishedBlogBySlug);
router.get('/testimonials', getActiveTestimonials);
router.get('/pages', getPublishedPages);
router.get('/pages/:slug', getPublishedPageBySlug);
router.get('/services', getActiveServices);
router.get('/portfolios', getActivePortfolios);
router.get('/portfolios/:id', getPortfolioById);
router.get('/about', getAboutData);
router.get('/team', getActiveTeam);
router.post('/contact', submitContactForm);
router.get('/settings', getSiteSettings);

module.exports = router;
