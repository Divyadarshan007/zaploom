/**
 * Page Model - generic CMS pages
 */

const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    content: { type: String, required: [true, 'Content is required'] },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    metaTitle: { type: String, trim: true },
    metaDescription: { type: String, trim: true },
  },
  { timestamps: true }
);

pageSchema.index({ status: 1 });

module.exports = mongoose.model('Page', pageSchema);
