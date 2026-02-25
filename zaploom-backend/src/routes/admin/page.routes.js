/**
 * Admin Page Routes
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const validate = require('../../utils/middleware/validation.middleware');
const { createPageSchema, updatePageSchema } = require('./validators/page.validator');
const {
  createPage,
  getPages,
  getPageById,
  updatePage,
  deletePage,
} = require('./controllers/page.controller');

router.post('/', adminAuthGuard, validate(createPageSchema), createPage);
router.get('/', adminAuthGuard, getPages);
router.get('/:id', adminAuthGuard, getPageById);
router.put('/:id', adminAuthGuard, validate(updatePageSchema), updatePage);
router.delete('/:id', adminAuthGuard, deletePage);

module.exports = router;
