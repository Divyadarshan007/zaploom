/**
 * About Seeder (singleton)
 * Usage: node src/seeders/about.seeder.js | npm run seed:about
 */

require('dotenv').config();
const mongoose = require('mongoose');
const About = require('../models/About.model');
const env = require('../config/env');

const aboutData = {
    heroTitle: 'We Build Digital Experiences',
    heroDescription: 'We are a passionate team of developers, designers, and strategists dedicated to crafting exceptional digital products that make a difference.',
    heroImage: '',
    missionTitle: 'Empowering Digital Transformation through Intelligent Innovation',
    missionDescription: 'At Zaploom, our mission is to orchestrate the future of business by delivering high-impact, AI-driven digital solutions. We bridge the gap between complex engineering and strategic growth, empowering enterprises with scalable software, data-driven insights, and intuitive user experiences that redefine what\'s possible in the digital age.',
    missionImage: '',
    missionPoints: [
        'Innovative AI Integration: Pioneering the use of LLMs and predictive analytics to automate and optimize business workflows.',
        'Scalable Web & Mobile Ecosystems: Crafting robust, high-performance platforms that grow with your business needs.',
        'Data-Driven Strategic Consulting: Transforming raw data into actionable intelligence through advanced business analytics.',
        'Customized Software Solutions: Building tailored CRM, SaaS, and ERP systems that solve unique operational challenges.',
        'Aesthetic & Functional Design: Delivering UI/UX that combines premium aesthetics with seamless user engagement.',
    ],
    teamMembers: [
        { name: 'Arjun Mehta', role: 'CEO & Founder', image: '', socialLinks: { facebook: '#', twitter: '#', instagram: '#', linkedin: '#' } },
        { name: 'Kavya Reddy', role: 'Lead Designer', image: '', socialLinks: { facebook: '#', twitter: '#', instagram: '#', linkedin: '#' } },
        { name: 'Rohan Desai', role: 'CTO', image: '', socialLinks: { facebook: '#', twitter: '#', instagram: '#', linkedin: '#' } },
    ],
    stats: [
        { label: 'PROJECTS COMPLETED', value: '90' },
        { label: 'HAPPY CLIENTS', value: '120' },
        { label: 'WEB AWARDS', value: '50' },
        { label: 'OUR EXPERTS', value: '20' },
    ],
    isActive: true,
};

const seedAbout = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const existing = await About.findOne();
        if (existing) {
            console.log('⚠️  About page data already exists. Skipping.');
            await mongoose.connection.close();
            process.exit(0);
        }

        await About.create(aboutData);
        console.log('✅ About page data created');

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedAbout();
