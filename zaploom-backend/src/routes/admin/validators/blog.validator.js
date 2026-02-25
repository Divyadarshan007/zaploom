const Joi = require('joi');

const createBlogSchema = Joi.object({
  title: Joi.string().required().messages({ 'any.required': 'Title is required' }),
  slug: Joi.string().allow('').optional(),
  content: Joi.string().required().messages({ 'any.required': 'Content is required' }),
  excerpt: Joi.string().allow('').optional(),
  description: Joi.string().allow('').optional(),
  category: Joi.string().allow('').optional(),
  featuredImage: Joi.string().allow('').optional(),
  status: Joi.string().valid('draft', 'published').default('draft'),
  authorBio: Joi.string().allow('').optional(),
  authorImage: Joi.string().allow('').optional(),
  ctaHeading: Joi.string().allow('').optional(),
  ctaDescription: Joi.string().allow('').optional(),
  ctaPrimaryLabel: Joi.string().allow('').optional(),
  ctaPrimaryHref: Joi.string().allow('').optional(),
  ctaSecondaryLabel: Joi.string().allow('').optional(),
  ctaSecondaryHref: Joi.string().allow('').optional(),
  metaTitle: Joi.string().allow('').optional(),
  metaDescription: Joi.string().allow('').optional(),
  metaKeywords: Joi.array().items(Joi.string()).optional(),
});

const updateBlogSchema = Joi.object({
  title: Joi.string().optional(),
  slug: Joi.string().allow('').optional(),
  content: Joi.string().optional(),
  excerpt: Joi.string().allow('').optional(),
  description: Joi.string().allow('').optional(),
  category: Joi.string().allow('').optional(),
  featuredImage: Joi.string().allow('').optional(),
  status: Joi.string().valid('draft', 'published').optional(),
  authorBio: Joi.string().allow('').optional(),
  authorImage: Joi.string().allow('').optional(),
  ctaHeading: Joi.string().allow('').optional(),
  ctaDescription: Joi.string().allow('').optional(),
  ctaPrimaryLabel: Joi.string().allow('').optional(),
  ctaPrimaryHref: Joi.string().allow('').optional(),
  ctaSecondaryLabel: Joi.string().allow('').optional(),
  ctaSecondaryHref: Joi.string().allow('').optional(),
  metaTitle: Joi.string().allow('').optional(),
  metaDescription: Joi.string().allow('').optional(),
  metaKeywords: Joi.array().items(Joi.string()).optional(),
}).min(1);

module.exports = { createBlogSchema, updateBlogSchema };
