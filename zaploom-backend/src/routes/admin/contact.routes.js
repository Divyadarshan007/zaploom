/**
 * Admin Contact Submission Routes
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const {
    getContacts,
    getContactById,
    updateContactStatus,
    deleteContact,
} = require('./controllers/contact.controller');

router.get('/', adminAuthGuard, getContacts);
router.get('/:id', adminAuthGuard, getContactById);
router.put('/:id', adminAuthGuard, updateContactStatus);
router.delete('/:id', adminAuthGuard, deleteContact);

module.exports = router;
