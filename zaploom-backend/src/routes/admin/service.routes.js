/**
 * Admin Service Routes
 * Handles service CRUD operations for admin
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const validate = require('../../utils/middleware/validation.middleware');
const { createServiceSchema, updateServiceSchema } = require('./validators/service.validator');
const {
    createService,
    getServices,
    getServiceById,
    updateService,
    deleteService,
} = require('./controllers/service.controller');

/**
 * POST /api/admin/service
 * Create a new service
 */
router.post('/', adminAuthGuard, validate(createServiceSchema), createService);

/**
 * GET /api/admin/service
 * Get all services with pagination
 */
router.get('/', adminAuthGuard, getServices);

/**
 * GET /api/admin/service/:id
 * Get a single service by ID
 */
router.get('/:id', adminAuthGuard, getServiceById);

/**
 * PUT /api/admin/service/:id
 * Update a service
 */
router.put('/:id', adminAuthGuard, validate(updateServiceSchema), updateService);

/**
 * DELETE /api/admin/service/:id
 * Delete a service
 */
router.delete('/:id', adminAuthGuard, deleteService);

module.exports = router;
