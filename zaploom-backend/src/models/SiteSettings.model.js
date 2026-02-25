/**
 * SiteSettings Model - singleton for global site settings
 */

const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
    {
        phone: { type: String, default: '', trim: true },
        email: { type: String, default: '', trim: true },
        address: { type: String, default: '', trim: true },
        officeHours: { type: String, default: '', trim: true },
        mapEmbedUrl: { type: String, default: '' },
        socialLinks: {
            facebook: { type: String, default: '#' },
            twitter: { type: String, default: '#' },
            instagram: { type: String, default: '#' },
            linkedin: { type: String, default: '#' },
            youtube: { type: String, default: '#' },
        },
        offices: [
            {
                city: { type: String, trim: true },
                phone: { type: String, trim: true },
                address: { type: String, trim: true },
                email: { type: String, trim: true },
            },
        ],
    },
    { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
