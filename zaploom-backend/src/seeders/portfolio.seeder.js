/**
 * Portfolio Seeder
 * Usage: node src/seeders/portfolio.seeder.js | npm run seed:portfolios
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio.model');
const env = require('../config/env');

const portfoliosData = [
    {
        title: 'ZapLoom – Business Management Platform',
        subtitle: 'SaaS Application',
        summary: 'A comprehensive business management platform with CRM, invoicing, and analytics modules built for growing enterprises.',
        points: ['Role-based access control', 'Real-time analytics dashboard', 'Automated invoicing'],
        category: 'Web Application',
        order: 1,
        isActive: true,
        status: 'published',
        playStoreLink: '#',
        appStoreLink: '#',
        readMoreLink: '#',
        websiteLink: '#',
    },
    {
        title: 'FitTrack – Fitness Tracking App',
        subtitle: 'Mobile Application',
        summary: 'A cross-platform fitness tracking app with workout plans, progress tracking, and social features.',
        points: ['Workout planner', 'Progress charts', 'Social leaderboard', 'Wearable integration'],
        category: 'Mobile App',
        order: 2,
        isActive: true,
        status: 'published',
        playStoreLink: '#',
        appStoreLink: '#',
        readMoreLink: '#',
        websiteLink: '#',
    },
    {
        title: 'ShopEase – E-Commerce Platform',
        subtitle: 'E-Commerce',
        summary: 'A modern e-commerce platform with product management, payment integration, and order tracking.',
        points: ['Multi-vendor support', 'Payment gateway integration', 'Inventory management'],
        category: 'Web Application',
        order: 3,
        isActive: true,
        status: 'published',
        playStoreLink: '#',
        appStoreLink: '#',
        readMoreLink: '#',
        websiteLink: '#',
    },
    {
        title: 'MediCare – Healthcare Portal',
        subtitle: 'Healthcare',
        summary: 'A HIPAA-compliant healthcare portal for appointment booking, patient records, and telemedicine.',
        points: ['Appointment scheduling', 'Electronic health records', 'Video consultations'],
        category: 'Web Application',
        order: 4,
        isActive: true,
        status: 'published',
        playStoreLink: '#',
        appStoreLink: '#',
        readMoreLink: '#',
        websiteLink: '#',
    },
    {
        title: 'EduLearn – Online Learning Platform',
        subtitle: 'EdTech',
        summary: 'An interactive learning platform with video courses, quizzes, certifications, and progress tracking.',
        points: ['Video streaming', 'Interactive quizzes', 'Certificate generation', 'Progress analytics'],
        category: 'Web Application',
        order: 5,
        isActive: true,
        status: 'published',
        playStoreLink: '#',
        appStoreLink: '#',
        readMoreLink: '#',
        websiteLink: '#',
    },
];

const seedPortfolios = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        let created = 0;
        let skipped = 0;
        for (const d of portfoliosData) {
            const exists = await Portfolio.findOne({ title: d.title });
            if (exists) {
                console.log(`⚠️  Portfolio "${d.title}" exists. Skipping.`);
                skipped++;
                continue;
            }
            await Portfolio.create(d);
            created++;
            console.log(`✅ Created: ${d.title}`);
        }

        console.log(`\n📊 Created: ${created}, Skipped: ${skipped}`);
        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedPortfolios();
