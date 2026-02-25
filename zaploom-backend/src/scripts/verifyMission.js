require('dotenv').config();
const mongoose = require('mongoose');
const About = require('../models/About.model');
const env = require('../config/env');

const verify = async () => {
    try {
        await mongoose.connect(env.MONGODB_URI);
        const about = await About.findOne();
        if (about) {
            console.log('--- MISSION VERIFICATION ---');
            console.log('Title:', about.missionTitle);
            console.log('Description:', about.missionDescription);
            console.log('Points:', JSON.stringify(about.missionPoints, null, 2));
            console.log('--- END ---');
        } else {
            console.log('❌ No About record found.');
        }
        await mongoose.connection.close();
    } catch (err) {
        console.error('❌ Error:', err);
        process.exit(1);
    }
};

verify();
