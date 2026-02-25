const Joi = require('joi');

const createPageSchema = Joi.object({
  title: Joi.string().required().messages({ 'any.required': 'Title is required' }),
  slug: Joi.string().allow('').optional(),
  content: Joi.string().required().messages({ 'any.required': 'Content is required' }),
  status: Joi.string().valid('draft', 'published').default('draft'),
  metaTitle: Joi.string().allow('').optional(),
  metaDescription: Joi.string().allow('').optional(),
});

const updatePageSchema = Joi.object({
  title: Joi.string().optional(),
  content: Joi.string().optional(),
  status: Joi.string().valid('draft', 'published').optional(),
  metaTitle: Joi.string().allow('').optional(),
  metaDescription: Joi.string().allow('').optional(),
}).min(1);

module.exports = { createPageSchema, updatePageSchema };
