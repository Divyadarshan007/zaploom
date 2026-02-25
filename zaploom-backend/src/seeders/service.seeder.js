/**
 * Service Seeder
 * Usage: node src/seeders/service.seeder.js | npm run seed:services
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Service = require('../models/Service.model');
const env = require('../config/env');
const { generateSlug } = require('../utils/helpers');

const servicesData = [
    {
        title: 'Web Development',
        description: '<p>Custom websites and web applications built for scale. We use modern frameworks to deliver high-performance web solutions.</p>',
        shortDescription: 'Custom websites and web applications built for scale.',
        category: 'other',
        icon: 'fa fa-laptop',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 1,
        duration: '4-8 weeks',
        priceRange: { min: 50000, max: 200000, currency: 'INR' },
        seo: { metaTitle: 'Web Development Services', metaDescription: 'Custom websites and web applications built for scale.' },
    },
    {
        title: 'AI Integration Service',
        description: '<p>Empower your business with cutting-edge AI solutions. We integrate LLMs, computer vision, and predictive analytics into your existing workflows.</p>',
        shortDescription: 'Empower your business with cutting-edge AI solutions.',
        category: 'other',
        icon: 'fa fa-microchip',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 2,
        duration: '6-12 weeks',
        priceRange: { min: 100000, max: 1000000, currency: 'INR' },
        seo: { metaTitle: 'AI Integration Services', metaDescription: 'Empower your business with cutting-edge AI solutions.' },
    },
    {
        title: 'Mobile Application Development',
        description: '<p>High-performance mobile apps for diverse business needs. Native and cross-platform solutions for iOS and Android.</p>',
        shortDescription: 'High-performance mobile apps for diverse business needs.',
        category: 'other',
        icon: 'fa fa-mobile',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 3,
        duration: '6-12 weeks',
        priceRange: { min: 80000, max: 500000, currency: 'INR' },
        seo: { metaTitle: 'Mobile App Development', metaDescription: 'High-performance mobile apps for diverse business needs.' },
    },
    {
        title: 'IT Consulting',
        description: '<p>Expert guidance to align your technology with business goals. We help you choose the right tech stack and architecture.</p>',
        shortDescription: 'Expert guidance to align your technology with business goals.',
        category: 'other',
        icon: 'fa fa-handshake-o',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 4,
        duration: '2-4 weeks',
        priceRange: { min: 30000, max: 150000, currency: 'INR' },
        seo: { metaTitle: 'IT Consulting Services', metaDescription: 'Expert guidance to align your technology with business goals.' },
    },
    {
        title: 'Custom Software Development',
        description: '<p>Tailored software solutions to solve complex business challenges. From CRM systems to automated workflows.</p>',
        shortDescription: 'Tailored software solutions to solve complex business challenges.',
        category: 'other',
        icon: 'fa fa-code',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 5,
        duration: '8-16 weeks',
        priceRange: { min: 100000, max: 1000000, currency: 'INR' },
        seo: { metaTitle: 'Custom Software Development', metaDescription: 'Tailored software solutions to solve complex business challenges.' },
    },
    {
        title: 'Business Analytics',
        description: '<p>Data-driven insights to help you make informed business decisions. We turn raw data into actionable intelligence.</p>',
        shortDescription: 'Data-driven insights to help you make informed business decisions.',
        category: 'other',
        icon: 'fa fa-line-chart',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 6,
        duration: 'Ongoing',
        priceRange: { min: 40000, max: 200000, currency: 'INR' },
        seo: { metaTitle: 'Business Analytics Services', metaDescription: 'Data-driven insights to help you make informed business decisions.' },
    },
    {
        title: 'SaaS Development',
        description: '<p>Scalable Software-as-a-Service solutions for modern businesses. Multi-tenant architecture and subscription management.</p>',
        shortDescription: 'Scalable Software-as-a-Service solutions for modern businesses.',
        category: 'other',
        icon: 'fa fa-cloud',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 7,
        duration: '10-20 weeks',
        priceRange: { min: 150000, max: 2000000, currency: 'INR' },
        seo: { metaTitle: 'SaaS Development Services', metaDescription: 'Scalable Software-as-a-Service solutions for modern businesses.' },
    },
    {
        title: 'Web Design',
        description: '<p>Creative and intuitive UI/UX designs for better user engagement. We focus on aesthetic and functional interface design.</p>',
        shortDescription: 'Creative and intuitive UI/UX designs for better user engagement.',
        category: 'other',
        icon: 'fa fa-paint-brush',
        status: 'published',
        featured: true,
        showOnHomePage: true,
        order: 8,
        duration: '2-4 weeks',
        priceRange: { min: 20000, max: 100000, currency: 'INR' },
        seo: { metaTitle: 'Web Design Services', metaDescription: 'Creative and intuitive UI/UX designs for better user engagement.' },
    },
];

const seedServices = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        console.log('🗑️  Clearing existing services...');
        await Service.deleteMany({});
        console.log('✅ Collection cleared');

        let created = 0;
        for (const d of servicesData) {
            const slug = generateSlug(d.title);
            await Service.create({ ...d, slug });
            created++;
            console.log(`✅ Created: ${d.title}`);
        }

        console.log(`\n📊 Created: ${created} new services.`);
        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedServices();
