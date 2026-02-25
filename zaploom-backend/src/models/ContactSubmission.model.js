/**
 * ContactSubmission Model
 */

const mongoose = require('mongoose');

const contactSubmissionSchema = new mongoose.Schema(
    {
        name: { type: String, required: [true, 'Name is required'], trim: true },
        email: { type: String, required: [true, 'Email is required'], trim: true },
        phone: { type: String, default: '', trim: true },
        organization: { type: String, default: '', trim: true },
        message: { type: String, required: [true, 'Message is required'], trim: true },
        isRead: { type: Boolean, default: false },
        status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new' },
    },
    { timestamps: true }
);

contactSubmissionSchema.index({ isRead: 1 });
contactSubmissionSchema.index({ status: 1 });
contactSubmissionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ContactSubmission', contactSubmissionSchema);
