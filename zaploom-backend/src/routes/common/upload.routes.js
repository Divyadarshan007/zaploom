/**
 * Upload Routes - image only, admin auth required
 */

const express = require('express');
const router = express.Router();
const { success, error } = require('../../utils/response');
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const { uploadImage } = require('../../utils/middleware/upload.middleware');
const env = require('../../config/env');

router.post(
  '/',
  adminAuthGuard,
  uploadImage.fields([{ name: 'file', maxCount: 1 }, { name: 'upload', maxCount: 1 }]),
  (req, res) => {
    try {
      const uploadedFile = (req.files?.file?.[0] || req.files?.upload?.[0]);
      if (!uploadedFile) return error(res, 'No file uploaded', 400);
      const baseUrl = env.BASE_URL || `http://localhost:${env.PORT}`;
      const fileUrl = `${baseUrl}/uploads/images/${uploadedFile.filename}`;
      return res.status(200).json({
        success: true,
        message: 'File uploaded successfully',
        url: fileUrl, // Top-level for CKEditor
        data: {
          url: fileUrl,
          filename: uploadedFile.filename,
          originalName: uploadedFile.originalname,
          size: uploadedFile.size,
          mimetype: uploadedFile.mimetype,
        },
      });
    } catch (err) {
      console.error('Upload Error:', err);
      if (err.code === 'LIMIT_FILE_SIZE') return error(res, 'File size exceeds 5MB limit', 400);
      return error(res, 'Failed to upload file');
    }
  }
);

module.exports = router;
