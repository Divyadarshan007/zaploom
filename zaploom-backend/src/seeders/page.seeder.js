/**
 * Page Seeder
 * Usage: node src/seeders/page.seeder.js | npm run seed:pages
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Page = require('../models/Page.model');
const env = require('../config/env');

const pagesData = [
  {
    title: 'About Us',
    slug: 'about-us',
    content: '<p>About Admin Boilerplate. We help businesses manage their content efficiently.</p>',
    status: 'published',
    metaTitle: 'About Us | Admin Boilerplate',
    metaDescription: 'Learn about Admin Boilerplate and our mission.',
  },
  {
    title: 'Contact',
    slug: 'contact',
    content: '<p>Get in touch with us. Email: support@admin-boilerplate.com</p>',
    status: 'published',
    metaTitle: 'Contact | Admin Boilerplate',
    metaDescription: 'Contact Admin Boilerplate for support.',
  },
  {
    title: 'FAQ',
    slug: 'faq',
    content: '<p>Frequently asked questions about our services.</p>',
    status: 'published',
    metaTitle: 'FAQ | Admin Boilerplate',
    metaDescription: 'Common questions and answers.',
  },
  {
    title: 'Privacy Policy',
    slug: 'privacy-policy',
    content: '<p>Your privacy is important to us. This policy explains how we collect, use, and protect your information.</p>',
    status: 'published',
    metaTitle: 'Privacy Policy | Admin Boilerplate',
    metaDescription: 'Our privacy policy and data protection practices.',
  },
  {
    title: 'Terms of Service',
    slug: 'terms-of-service',
    content: '<p>By using our services, you agree to these terms and conditions. Please read them carefully.</p>',
    status: 'published',
    metaTitle: 'Terms of Service | Admin Boilerplate',
    metaDescription: 'Terms and conditions for using our services.',
  },
];

const seedPages = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    let created = 0;
    let skipped = 0;
    for (const d of pagesData) {
      const exists = await Page.findOne({ slug: d.slug });
      if (exists) {
        console.log(`⚠️  Page "${d.slug}" exists. Skipping.`);
        skipped++;
        continue;
      }
      await Page.create(d);
      created++;
      console.log(`✅ Created: ${d.title} (${d.slug})`);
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

seedPages();
