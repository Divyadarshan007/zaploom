const Joi = require('joi');

const createTeamSchema = Joi.object({
    name: Joi.string().required().messages({ 'any.required': 'Name is required' }),
    designation: Joi.string().required().messages({ 'any.required': 'Designation is required' }),
    image: Joi.string().allow('').optional(),
    order: Joi.number().optional(),
    socialLinks: Joi.object({
        facebook: Joi.string().allow('').optional(),
        twitter: Joi.string().allow('').optional(),
        instagram: Joi.string().allow('').optional(),
        linkedin: Joi.string().allow('').optional(),
    }).optional(),
    isActive: Joi.boolean().optional(),
});

const updateTeamSchema = Joi.object({
    name: Joi.string().optional(),
    designation: Joi.string().optional(),
    image: Joi.string().allow('').optional(),
    order: Joi.number().optional(),
    socialLinks: Joi.object({
        facebook: Joi.string().allow('').optional(),
        twitter: Joi.string().allow('').optional(),
        instagram: Joi.string().allow('').optional(),
        linkedin: Joi.string().allow('').optional(),
    }).optional(),
    isActive: Joi.boolean().optional(),
}).min(1);

module.exports = { createTeamSchema, updateTeamSchema };
