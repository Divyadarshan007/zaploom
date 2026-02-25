/**
 * Admin Team Routes
 */

const express = require('express');
const router = express.Router();
const adminAuthGuard = require('../../utils/guards/adminAuth.guard');
const validate = require('../../utils/middleware/validation.middleware');
const {
    createTeamSchema,
    updateTeamSchema,
} = require('./validators/team.validator');
const {
    createTeamMember,
    getTeamMembers,
    getTeamMemberById,
    updateTeamMember,
    deleteTeamMember,
} = require('./controllers/team.controller');

router.post('/', adminAuthGuard, validate(createTeamSchema), createTeamMember);
router.get('/', adminAuthGuard, getTeamMembers);
router.get('/:id', adminAuthGuard, getTeamMemberById);
router.put('/:id', adminAuthGuard, validate(updateTeamSchema), updateTeamMember);
router.delete('/:id', adminAuthGuard, deleteTeamMember);

module.exports = router;
