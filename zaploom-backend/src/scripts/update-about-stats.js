/**
 * Utility script to update About page statistics
 * Run with: node src/scripts/update-about-stats.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const About = require('../models/About.model');
const env = require('../config/env');

const newStats = [
    { label: 'PROJECTS COMPLETED', value: '90' },
    { label: 'HAPPY CLIENTS', value: '120' },
    { label: 'WEB AWARDS', value: '50' },
    { label: 'OUR EXPERTS', value: '20' },
];

const updateStats = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const about = await About.findOne();
        if (!about) {
            console.log('⚠️  No About page data found to update.');
        } else {
            about.stats = newStats;
            await about.save();
            console.log('✅ About page statistics updated successfully');
        }

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close();
        }
        process.exit(1);
    }
};

updateStats();
