/**
 * Site Settings Seeder (singleton)
 * Usage: node src/seeders/settings.seeder.js | npm run seed:settings
 */

require('dotenv').config();
const mongoose = require('mongoose');
const SiteSettings = require('../models/SiteSettings.model');
const env = require('../config/env');

const settingsData = {
    phone: '+91 98765 00000',
    email: 'hello@adminboilerplate.com',
    address: '406, Square One Commercial, Bhimrad-Althan Rd, Apcha Nagar, Surat, Gujarat 395017',
    officeHours: 'Mon – Fri: 9:00 AM – 6:00 PM IST',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Square%20One%20Commercial%2C%20Surat%2C%20Gujarat%20395017&t=&z=15&ie=UTF8&iwloc=&output=embed',
    socialLinks: {
        facebook: 'https://facebook.com/adminboilerplate',
        twitter: 'https://twitter.com/adminboilerplate',
        instagram: 'https://instagram.com/adminboilerplate',
        linkedin: 'https://linkedin.com/company/adminboilerplate',
        youtube: 'https://youtube.com/@adminboilerplate',
    },
    offices: [
        {
            city: 'Bengaluru',
            phone: '+91 98765 00000',
            address: '4th Floor, Tech Park, Whitefield, Bengaluru 560066',
            email: 'bangalore@adminboilerplate.com',
        },
        {
            city: 'Mumbai',
            phone: '+91 98765 11111',
            address: '12th Floor, BKC Tower, Bandra Kurla Complex, Mumbai 400051',
            email: 'mumbai@adminboilerplate.com',
        },
    ],
};

const seedSettings = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const existing = await SiteSettings.findOne();
        if (existing) {
            console.log('⚠️  Site settings already exist. Skipping.');
            await mongoose.connection.close();
            process.exit(0);
        }

        await SiteSettings.create(settingsData);
        console.log('✅ Site settings created');

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedSettings();
