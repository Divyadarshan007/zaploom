/**
 * About Controller - singleton CRUD
 */

const About = require('../../../models/About.model');
const { success, error } = require('../../../utils/response');

const getAbout = async (req, res) => {
    try {
        let about = await About.findOne();
        if (!about) {
            about = new About();
            await about.save();
        }
        return success(res, 'About data retrieved successfully', { about });
    } catch (err) {
        console.error('Get About Error:', err);
        return error(res, 'Failed to retrieve about data');
    }
};

const updateAbout = async (req, res) => {
    try {
        let about = await About.findOne();
        if (!about) {
            about = new About();
        }
        const fields = ['heroTitle', 'heroDescription', 'heroImage', 'heroButtonText', 'heroButtonLink', 'missionTitle', 'missionDescription', 'missionImage', 'missionPoints', 'whyChooseUsTitle', 'whyChooseUsSubtitle', 'whyChooseUsPoints', 'whyChooseUsImage', 'teamMembers', 'stats', 'isActive'];
        fields.forEach((field) => {
            if (req.body[field] === undefined) return;
            // Skip empty strings so blank form fields don't wipe existing content
            if (typeof req.body[field] === 'string' && req.body[field].trim() === '') return;
            about[field] = req.body[field];
        });
        await about.save();
        return success(res, 'About data updated successfully', { about });
    } catch (err) {
        console.error('Update About Error:', err);
        return error(res, 'Failed to update about data');
    }
};

module.exports = { getAbout, updateAbout };
