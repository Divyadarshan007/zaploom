/**
 * Update Mission Content Script
 * Usage: node src/scripts/updateMission.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const About = require('../models/About.model');
const env = require('../config/env');

const missionData = {
    missionTitle: 'Empowering Digital Transformation through Intelligent Innovation',
    missionDescription: 'At Zaploom, our mission is to orchestrate the future of business by delivering high-impact, AI-driven digital solutions. We bridge the gap between complex engineering and strategic growth, empowering enterprises with scalable software, data-driven insights, and intuitive user experiences that redefine what\'s possible in the digital age.',
    missionPoints: [
        'Innovative AI Integration: Pioneering the use of LLMs and predictive analytics to automate and optimize business workflows.',
        'Scalable Web & Mobile Ecosystems: Crafting robust, high-performance platforms that grow with your business needs.',
        'Data-Driven Strategic Consulting: Transforming raw data into actionable intelligence through advanced business analytics.',
        'Customized Software Solutions: Building tailored CRM, SaaS, and ERP systems that solve unique operational challenges.',
        'Aesthetic & Functional Design: Delivering UI/UX that combines premium aesthetics with seamless user engagement.',
    ]
};

const updateMission = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        console.log('🔄 Updating About mission content...');
        const result = await About.findOneAndUpdate(
            {},
            { $set: missionData },
            { new: true, upsert: true }
        );

        if (result) {
            console.log('✅ Mission content updated successfully');
            console.log('New Mission Title:', result.missionTitle);
        } else {
            console.log('⚠️ No About record found to update.');
        }

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error updating mission content:', err);
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close();
        }
        process.exit(1);
    }
};

updateMission();
