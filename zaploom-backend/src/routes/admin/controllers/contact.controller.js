/**
 * Contact Submission Controller - admin views/manages submissions
 */

const ContactSubmission = require('../../../models/ContactSubmission.model');
const { success, error } = require('../../../utils/response');
const { getPaginationParams, formatPaginationResponse } = require('../../../utils/helpers');

const getContacts = async (req, res) => {
    try {
        const { page, limit, skip } = getPaginationParams(req.query);
        const { status, search } = req.query;
        const query = {};
        if (status) query.status = status;
        if (search) query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
            { message: { $regex: search, $options: 'i' } },
        ];
        const [contacts, total] = await Promise.all([
            ContactSubmission.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
            ContactSubmission.countDocuments(query),
        ]);
        const { data, pagination } = formatPaginationResponse(contacts, page, limit, total);
        return success(res, 'Contact submissions retrieved successfully', { contacts: data, ...pagination });
    } catch (err) {
        console.error('Get Contacts Error:', err);
        return error(res, 'Failed to retrieve contact submissions');
    }
};

const getContactById = async (req, res) => {
    try {
        const contact = await ContactSubmission.findById(req.params.id);
        if (!contact) return error(res, 'Contact submission not found', 404);
        if (!contact.isRead) {
            contact.isRead = true;
            contact.status = 'read';
            await contact.save();
        }
        return success(res, 'Contact submission retrieved successfully', { contact });
    } catch (err) {
        console.error('Get Contact Error:', err);
        if (err.name === 'CastError') return error(res, 'Invalid contact ID', 400);
        return error(res, 'Failed to retrieve contact submission');
    }
};

const updateContactStatus = async (req, res) => {
    try {
        const contact = await ContactSubmission.findById(req.params.id);
        if (!contact) return error(res, 'Contact submission not found', 404);
        if (req.body.status) contact.status = req.body.status;
        if (req.body.isRead !== undefined) contact.isRead = req.body.isRead;
        await contact.save();
        return success(res, 'Contact status updated successfully', { contact });
    } catch (err) {
        console.error('Update Contact Error:', err);
        return error(res, 'Failed to update contact status');
    }
};

const deleteContact = async (req, res) => {
    try {
        const contact = await ContactSubmission.findById(req.params.id);
        if (!contact) return error(res, 'Contact submission not found', 404);
        await ContactSubmission.findByIdAndDelete(req.params.id);
        return success(res, 'Contact submission deleted successfully');
    } catch (err) {
        console.error('Delete Contact Error:', err);
        if (err.name === 'CastError') return error(res, 'Invalid contact ID', 400);
        return error(res, 'Failed to delete contact submission');
    }
};

module.exports = { getContacts, getContactById, updateContactStatus, deleteContact };
