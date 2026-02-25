/**
 * Testimonial Seeder
 * Usage: node src/seeders/testimonial.seeder.js | npm run seed:testimonials
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Testimonial = require('../models/Testimonial.model');
const env = require('../config/env');

const testimonialsData = [
  {
    name: 'Rajesh Kumar',
    designation: 'Founder & CEO',
    company: 'TechStart India',
    content: 'This admin boilerplate made our workflow seamless. Highly recommended for businesses.',
    rating: 5,
    isFeatured: true,
    isActive: true,
    order: 1,
  },
  {
    name: 'Priya Sharma',
    designation: 'CFO',
    company: 'Growth Solutions Pvt Ltd',
    content: 'We reduced filing errors and saved significant time. Excellent platform.',
    rating: 5,
    isFeatured: true,
    isActive: true,
    order: 2,
  },
  {
    name: 'Amit Patel',
    designation: 'Business Owner',
    company: 'Digital Agency',
    content: 'Simple, reliable, and efficient. Exactly what we needed.',
    rating: 5,
    isFeatured: false,
    isActive: true,
    order: 3,
  },
  {
    name: 'Sneha Iyer',
    designation: 'Marketing Director',
    company: 'BrandCraft Studios',
    content: 'The admin panel is intuitive and powerful. Our team adopted it within a day.',
    rating: 4,
    isFeatured: true,
    isActive: true,
    order: 4,
  },
  {
    name: 'Vikram Singh',
    designation: 'CTO',
    company: 'CloudNine Technologies',
    content: 'Rock-solid architecture and great developer experience. We scaled effortlessly.',
    rating: 5,
    isFeatured: false,
    isActive: true,
    order: 5,
  },
];

const seedTestimonials = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    let created = 0;
    let skipped = 0;
    for (const d of testimonialsData) {
      const exists = await Testimonial.findOne({ name: d.name, company: d.company });
      if (exists) {
        console.log(`⚠️  Testimonial "${d.name}" (${d.company}) exists. Skipping.`);
        skipped++;
        continue;
      }
      await Testimonial.create(d);
      created++;
      console.log(`✅ Created: ${d.name} - ${d.company}`);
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

seedTestimonials();
