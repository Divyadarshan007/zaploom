/**
 * Testimonial Model
 * Fields: name, designation, content (description), main media (image upload OR YouTube Shorts video link)
 */

const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    designation: { type: String, trim: true, default: '' },
    content: { type: String, trim: true, default: '' },
    image: { type: String, default: '' },
    video: { type: String, default: '' },
    mediaType: { type: String, enum: ['image', 'video', 'none'], default: 'none' },
    isActive: { type: Boolean, default: true },
    showOnHomePage: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

testimonialSchema.index({ createdAt: -1 });
testimonialSchema.index({ isActive: 1 });
testimonialSchema.index({ order: 1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
