const Joi = require('joi');

const createPortfolioSchema = Joi.object({
    title: Joi.string().required().messages({ 'any.required': 'Title is required' }),
    subtitle: Joi.string().allow('').optional(),
    summary: Joi.string().allow('').optional(),
    description: Joi.string().allow('').optional(),
    points: Joi.array().items(Joi.string()).optional(),
    image: Joi.string().allow('').optional(),
    playStoreLink: Joi.string().allow('').optional(),
    appStoreLink: Joi.string().allow('').optional(),
    readMoreLink: Joi.string().allow('').optional(),
    websiteLink: Joi.string().allow('').optional(),
    category: Joi.string().allow('').optional(),
    order: Joi.number().integer().min(0).optional(),
    isActive: Joi.boolean().optional(),
    featured: Joi.boolean().optional(),
    status: Joi.string().valid('draft', 'published').default('draft'),
});

const updatePortfolioSchema = Joi.object({
    title: Joi.string().optional(),
    subtitle: Joi.string().allow('').optional(),
    summary: Joi.string().allow('').optional(),
    description: Joi.string().allow('').optional(),
    points: Joi.array().items(Joi.string()).optional(),
    image: Joi.string().allow('').optional(),
    playStoreLink: Joi.string().allow('').optional(),
    appStoreLink: Joi.string().allow('').optional(),
    readMoreLink: Joi.string().allow('').optional(),
    websiteLink: Joi.string().allow('').optional(),
    category: Joi.string().allow('').optional(),
    order: Joi.number().integer().min(0).optional(),
    isActive: Joi.boolean().optional(),
    featured: Joi.boolean().optional(),
    status: Joi.string().valid('draft', 'published').optional(),
}).min(1);

module.exports = { createPortfolioSchema, updatePortfolioSchema };
