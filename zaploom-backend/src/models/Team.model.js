/**
 * Team Model
 */

const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, 'Name is required'], trim: true },
        designation: { type: String, required: [true, 'Designation is required'], trim: true },
        image: { type: String, default: '' },
        order: { type: Number, default: 0 },
        socialLinks: {
            facebook: { type: String, default: '#' },
            twitter: { type: String, default: '#' },
            instagram: { type: String, default: '#' },
            linkedin: { type: String, default: '#' },
        },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

teamSchema.index({ isActive: 1 });
teamSchema.index({ order: 1 });

module.exports = mongoose.model('Team', teamSchema);
