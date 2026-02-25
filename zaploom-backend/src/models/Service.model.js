/**
 * Service Model
 * Schema for standalone service entities
 */

const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Service title is required'],
            trim: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Service description is required'],
            trim: true,
        },
        shortDescription: {
            type: String,
            trim: true,
        },
        image: {
            url: {
                type: String,
                default: '',
            },
            alt: {
                type: String,
                default: '',
            },
        },
        images: [
            {
                url: String,
                alt: String,
            },
        ],
        category: {
            type: String,
            enum: ['clinical', 'cosmetic', 'laser', 'other'],
            default: 'other',
        },
        icon: {
            type: String,
            trim: true,
        },
        serviceType: {
            type: String,
            trim: true,
        },
        requiredDocuments: [
            {
                icon: { type: String, default: 'description' },
                title: { type: String, trim: true },
                description: { type: String, trim: true },
            },
        ],
        priceRange: {
            min: {
                type: Number,
            },
            max: {
                type: Number,
            },
            currency: {
                type: String,
                default: 'INR',
            },
        },
        duration: {
            type: String,
            trim: true,
        },
        trending: {
            type: Boolean,
            default: false,
        },
        featured: {
            type: Boolean,
            default: false,
        },
        popular: {
            type: Boolean,
            default: false,
        },
        status: {
            type: String,
            enum: ['draft', 'published'],
            default: 'draft',
        },
        showOnHomePage: {
            type: Boolean,
            default: false,
        },
        order: {
            type: Number,
            default: 0,
        },
        link: {
            type: String,
            trim: true,
        },
        seo: {
            metaTitle: {
                type: String,
                trim: true,
            },
            metaDescription: {
                type: String,
                trim: true,
            },
            metaKeywords: [
                {
                    type: String,
                    trim: true,
                },
            ],
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster queries (slug already has unique index from unique: true)
serviceSchema.index({ status: 1 });
serviceSchema.index({ category: 1 });
serviceSchema.index({ featured: 1 });
serviceSchema.index({ popular: 1 });

const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;
