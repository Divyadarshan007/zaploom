/**
 * Portfolio Model
 */

const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema(
    {
        title: { type: String, required: [true, 'Title is required'], trim: true },
        subtitle: { type: String, trim: true, default: '' },
        summary: { type: String, trim: true, default: '' },
        description: { type: String, trim: true, default: '' },
        points: [{ type: String, trim: true }],
        image: { type: String, default: '' },
        playStoreLink: { type: String, default: '#', trim: true },
        appStoreLink: { type: String, default: '#', trim: true },
        readMoreLink: { type: String, default: '#', trim: true },
        websiteLink: { type: String, default: '#', trim: true },
        category: { type: String, trim: true, default: '' },
        order: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
        featured: { type: Boolean, default: false },
        status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    },
    { timestamps: true }
);

portfolioSchema.index({ isActive: 1, status: 1 });
portfolioSchema.index({ order: 1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);
