/**
 * Blog Model
 */

const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    content: { type: String, required: [true, 'Content is required'] },
    excerpt: { type: String, trim: true },
    description: { type: String, trim: true },
    category: { type: String, trim: true },
    readTime: { type: String, trim: true },
    featuredImage: { type: String, default: '' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin', required: true },
    authorBio: { type: String, trim: true, default: '' },
    authorImage: { type: String, trim: true, default: '' },
    ctaHeading: { type: String, trim: true, default: '' },
    ctaDescription: { type: String, trim: true, default: '' },
    ctaPrimaryLabel: { type: String, trim: true, default: '' },
    ctaPrimaryHref: { type: String, trim: true, default: '' },
    ctaSecondaryLabel: { type: String, trim: true, default: '' },
    ctaSecondaryHref: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    publishedAt: { type: Date },
    tags: [{ type: String, trim: true }],
    metaTitle: { type: String, trim: true },
    metaDescription: { type: String, trim: true },
    metaKeywords: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

blogSchema.index({ status: 1 });
blogSchema.index({ publishedAt: -1 });

module.exports = mongoose.model('Blog', blogSchema);
