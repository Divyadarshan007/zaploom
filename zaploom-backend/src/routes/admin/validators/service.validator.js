/**
 * Service Validators
 * Joi validation schemas for service routes
 */

const Joi = require('joi');

const createServiceSchema = Joi.object({
    title: Joi.string().required().messages({
        'any.required': 'Service title is required',
    }),
    slug: Joi.string().allow('').optional(),
    description: Joi.string().required().messages({
        'any.required': 'Service description is required',
    }),
    shortDescription: Joi.string().allow('').optional(),
    image: Joi.object({
        url: Joi.string().allow('').optional(),
        alt: Joi.string().allow('').optional(),
    }).optional(),
    images: Joi.array().items(
        Joi.object({
            url: Joi.string().required(),
            alt: Joi.string().allow('').optional(),
        })
    ).optional(),
    category: Joi.string().valid('clinical', 'cosmetic', 'laser', 'other').default('other'),
    icon: Joi.string().allow('').optional(),
    serviceType: Joi.string().allow('').optional(),
    requiredDocuments: Joi.array()
        .items(
            Joi.object({
                icon: Joi.string().allow('').optional(),
                title: Joi.string().allow('').optional(),
                description: Joi.string().allow('').optional(),
            })
        )
        .optional(),
    priceRange: Joi.object({
        min: Joi.number().optional(),
        max: Joi.number().optional(),
        currency: Joi.string().optional(),
    }).optional(),
    duration: Joi.string().allow('').optional(),
    trending: Joi.boolean().optional(),
    featured: Joi.boolean().optional(),
    popular: Joi.boolean().optional(),
    status: Joi.string().valid('draft', 'published').default('draft'),
    showOnHomePage: Joi.boolean().optional(),
    order: Joi.number().optional(),
    link: Joi.string().allow('').optional(),
    seo: Joi.object({
        metaTitle: Joi.string().allow('').optional(),
        metaDescription: Joi.string().allow('').optional(),
        metaKeywords: Joi.array().items(Joi.string()).optional(),
    }).optional(),
});

const updateServiceSchema = Joi.object({
    title: Joi.string().optional(),
    slug: Joi.string().allow('').optional(),
    description: Joi.string().optional(),
    shortDescription: Joi.string().allow('').optional(),
    image: Joi.object({
        url: Joi.string().allow('').optional(),
        alt: Joi.string().allow('').optional(),
    }).optional(),
    images: Joi.array().items(
        Joi.object({
            url: Joi.string().required(),
            alt: Joi.string().allow('').optional(),
        })
    ).optional(),
    category: Joi.string().valid('clinical', 'cosmetic', 'laser', 'other').optional(),
    icon: Joi.string().allow('').optional(),
    serviceType: Joi.string().allow('').optional(),
    requiredDocuments: Joi.array()
        .items(
            Joi.object({
                icon: Joi.string().allow('').optional(),
                title: Joi.string().allow('').optional(),
                description: Joi.string().allow('').optional(),
            })
        )
        .optional(),
    priceRange: Joi.object({
        min: Joi.number().optional(),
        max: Joi.number().optional(),
        currency: Joi.string().optional(),
    }).optional(),
    duration: Joi.string().allow('').optional(),
    trending: Joi.boolean().optional(),
    featured: Joi.boolean().optional(),
    popular: Joi.boolean().optional(),
    status: Joi.string().valid('draft', 'published').optional(),
    showOnHomePage: Joi.boolean().optional(),
    order: Joi.number().optional(),
    link: Joi.string().allow('').optional(),
    seo: Joi.object({
        metaTitle: Joi.string().allow('').optional(),
        metaDescription: Joi.string().allow('').optional(),
        metaKeywords: Joi.array().items(Joi.string()).optional(),
    }).optional(),
}).min(1);

module.exports = {
    createServiceSchema,
    updateServiceSchema,
};
