/**
 * Admin Portfolio Routes
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const validate = require('../../utils/middleware/validation.middleware');
const { createPortfolioSchema, updatePortfolioSchema } = require('./validators/portfolio.validator');
const {
    createPortfolio,
    getPortfolios,
    getPortfolioById,
    updatePortfolio,
    deletePortfolio,
} = require('./controllers/portfolio.controller');

router.post('/', adminAuthGuard, validate(createPortfolioSchema), createPortfolio);
router.get('/', adminAuthGuard, getPortfolios);
router.get('/:id', adminAuthGuard, getPortfolioById);
router.put('/:id', adminAuthGuard, validate(updatePortfolioSchema), updatePortfolio);
router.delete('/:id', adminAuthGuard, deletePortfolio);

module.exports = router;
