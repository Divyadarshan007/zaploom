const Joi = require('joi');

const createTestimonialSchema = Joi.object({
  name: Joi.string().required().messages({ 'any.required': 'Name is required' }),
  designation: Joi.string().allow('').optional(),
  content: Joi.string().allow('').optional(),
  image: Joi.string().allow('').optional(),
  video: Joi.string().allow('').optional(),
  mediaType: Joi.string().valid('image', 'video', 'none').default('none'),
  isActive: Joi.boolean().optional(),
  showOnHomePage: Joi.boolean().optional(),
  featured: Joi.boolean().optional(),
  order: Joi.number().optional(),
});

const updateTestimonialSchema = Joi.object({
  name: Joi.string().optional(),
  designation: Joi.string().allow('').optional(),
  content: Joi.string().optional(),
  image: Joi.string().allow('').optional(),
  video: Joi.string().allow('').optional(),
  mediaType: Joi.string().valid('image', 'video', 'none').optional(),
  isActive: Joi.boolean().optional(),
  showOnHomePage: Joi.boolean().optional(),
  featured: Joi.boolean().optional(),
  order: Joi.number().optional(),
}).min(1);

module.exports = { createTestimonialSchema, updateTestimonialSchema };
