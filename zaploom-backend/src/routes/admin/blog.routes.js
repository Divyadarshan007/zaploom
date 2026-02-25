/**
 * Admin Blog Routes
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const validate = require('../../utils/middleware/validation.middleware');
const { createBlogSchema, updateBlogSchema } = require('./validators/blog.validator');
const {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require('./controllers/blog.controller');

router.post('/', adminAuthGuard, validate(createBlogSchema), createBlog);
router.get('/', adminAuthGuard, getBlogs);
router.get('/:id', adminAuthGuard, getBlogById);
router.put('/:id', adminAuthGuard, validate(updateBlogSchema), updateBlog);
router.delete('/:id', adminAuthGuard, deleteBlog);

module.exports = router;
