/**
 * Contact Submission Seeder
 * Usage: node src/seeders/contact.seeder.js | npm run seed:contacts
 */

require('dotenv').config();
const mongoose = require('mongoose');
const ContactSubmission = require('../models/ContactSubmission.model');
const env = require('../config/env');

const contactsData = [
    {
        name: 'Ananya Gupta',
        email: 'ananya.gupta@example.com',
        phone: '+91 98765 43210',
        organization: 'StartupHub India',
        message: 'Hi, I would like to discuss a potential partnership for our upcoming product launch. Please get back to me at your earliest convenience.',
        isRead: false,
        status: 'new',
    },
    {
        name: 'Rahul Verma',
        email: 'rahul.verma@example.com',
        phone: '+91 87654 32109',
        organization: 'FinServe Solutions',
        message: 'We are looking for a team to build a custom CRM solution. Can we schedule a call to discuss requirements?',
        isRead: true,
        status: 'read',
    },
    {
        name: 'Meera Joshi',
        email: 'meera.joshi@example.com',
        phone: '+91 76543 21098',
        organization: '',
        message: 'I love your portfolio! Can you share a quote for redesigning our company website?',
        isRead: true,
        status: 'replied',
    },
    {
        name: 'Karan Shah',
        email: 'karan.shah@example.com',
        phone: '',
        organization: 'GreenTech Pvt Ltd',
        message: 'Interested in your cloud infrastructure services. We need to migrate our legacy systems to AWS.',
        isRead: false,
        status: 'new',
    },
    {
        name: 'Divya Nair',
        email: 'divya.nair@example.com',
        phone: '+91 65432 10987',
        organization: 'EduBright Academy',
        message: 'We are an ed-tech startup looking for a mobile app development partner. Would love to chat about our requirements.',
        isRead: false,
        status: 'new',
    },
];

const seedContacts = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const count = await ContactSubmission.countDocuments();
        if (count > 0) {
            console.log(`⚠️  ${count} contact submission(s) already exist. Skipping.`);
            await mongoose.connection.close();
            process.exit(0);
        }

        await ContactSubmission.insertMany(contactsData);
        console.log(`✅ Created ${contactsData.length} contact submissions`);

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedContacts();
