/**
 * Admin Seeder
 * Usage: node src/seeders/admin.seeder.js | npm run seed:admin
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin.model');
const env = require('../config/env');

const adminData = {
  email: process.env.ADMIN_EMAIL || 'admin@admin-boilerplate.com',
  password: process.env.ADMIN_PASSWORD || 'admin123',
  name: process.env.ADMIN_NAME || 'Admin User',
  role: process.env.ADMIN_ROLE || 'super_admin',
  isActive: true,
};

const seedAdmin = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const existing = await Admin.findOne({ email: adminData.email });
    if (existing) {
      console.log(`⚠️  Admin ${adminData.email} already exists. Skipping.`);
      await mongoose.connection.close();
      process.exit(0);
    }

    const admin = new Admin(adminData);
    await admin.save();
    console.log('✅ Admin created');
    console.log(`   Email: ${adminData.email}`);
    console.log(`   Password: ${adminData.password}`);
    console.log('⚠️  Change default password after first login.');

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedAdmin();
