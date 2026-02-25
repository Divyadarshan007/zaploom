/**
 * SiteSettings Controller - singleton CRUD
 */

const SiteSettings = require('../../../models/SiteSettings.model');
const { success, error } = require('../../../utils/response');

const getSettings = async (req, res) => {
    try {
        let settings = await SiteSettings.findOne();
        if (!settings) {
            settings = new SiteSettings();
            await settings.save();
        }
        return success(res, 'Settings retrieved successfully', { settings });
    } catch (err) {
        console.error('Get Settings Error:', err);
        return error(res, 'Failed to retrieve settings');
    }
};

const updateSettings = async (req, res) => {
    try {
        let settings = await SiteSettings.findOne();
        if (!settings) {
            settings = new SiteSettings();
        }
        const fields = ['phone', 'email', 'address', 'officeHours', 'mapEmbedUrl', 'socialLinks', 'offices'];
        fields.forEach((field) => {
            if (req.body[field] !== undefined) settings[field] = req.body[field];
        });
        await settings.save();
        return success(res, 'Settings updated successfully', { settings });
    } catch (err) {
        console.error('Update Settings Error:', err);
        return error(res, 'Failed to update settings');
    }
};

module.exports = { getSettings, updateSettings };
