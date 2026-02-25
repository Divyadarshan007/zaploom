/**
 * Blog Seeder
 * Usage: node src/seeders/blog.seeder.js | npm run seed:blogs
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Blog = require('../models/Blog.model');
const Admin = require('../models/Admin.model');
const env = require('../config/env');
const { generateSlug } = require('../utils/helpers');

const blogsData = [
  {
    title: 'Welcome to Admin Boilerplate',
    description: 'An introduction to the admin boilerplate.',
    excerpt: 'Get started with Admin Boilerplate and manage your content efficiently.',
    content: '<p>Welcome to Admin Boilerplate. This is your first blog post.</p><p>This boilerplate helps you manage your content efficiently.</p>',
    category: 'General',
    readTime: '2 min read',
    tags: ['introduction', 'getting-started'],
    status: 'published',
    publishedAt: new Date(),
    metaTitle: 'Welcome to Admin Boilerplate',
    metaDescription: 'An introduction to our platform.',
  },
  {
    title: 'Understanding E-Filing Basics',
    description: 'Learn the basics of e-filing.',
    excerpt: 'E-filing made simple. Key concepts you need to know.',
    content: '<p>E-filing basics help you submit documents online securely.</p><p>Understanding the process saves time and reduces errors.</p>',
    category: 'Guide',
    readTime: '4 min read',
    tags: ['e-filing', 'basics', 'guide'],
    status: 'published',
    publishedAt: new Date(),
    metaTitle: 'Understanding E-Filing Basics',
    metaDescription: 'Learn the basics of e-filing.',
  },
  {
    title: 'Tips for Faster Document Processing',
    description: 'Speed up your document workflow.',
    excerpt: 'Practical tips to process documents more efficiently.',
    content: '<p>Organize your documents. Use consistent naming. Automate where possible.</p>',
    category: 'Tips',
    readTime: '3 min read',
    tags: ['tips', 'productivity'],
    status: 'published',
    publishedAt: new Date(),
    metaTitle: 'Tips for Faster Document Processing',
    metaDescription: 'Speed up your document workflow.',
  },
  {
    title: 'How to Build a Scalable Admin Panel',
    description: 'Best practices for building scalable admin dashboards.',
    excerpt: 'Learn the architecture behind scalable admin panels.',
    content: '<p>Start with a component-based structure. Use role-based access control. Keep your API layer clean and versioned.</p>',
    category: 'Development',
    readTime: '5 min read',
    tags: ['admin', 'scalability', 'architecture'],
    status: 'published',
    publishedAt: new Date(),
    metaTitle: 'How to Build a Scalable Admin Panel',
    metaDescription: 'Best practices for building scalable admin dashboards.',
  },
  {
    title: 'Security Best Practices for Web Applications',
    description: 'Essential security measures every web app should implement.',
    excerpt: 'Protect your web application with these proven security practices.',
    content: '<p>Implement HTTPS everywhere. Use parameterized queries. Validate all inputs. Keep dependencies updated regularly.</p>',
    category: 'Security',
    readTime: '6 min read',
    tags: ['security', 'web', 'best-practices'],
    status: 'published',
    publishedAt: new Date(),
    metaTitle: 'Security Best Practices for Web Applications',
    metaDescription: 'Essential security measures every web app should implement.',
  },
];

const seedBlogs = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    let admin = await Admin.findOne();
    if (!admin) {
      admin = new Admin({
        email: process.env.ADMIN_EMAIL || 'admin@admin-boilerplate.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
        name: process.env.ADMIN_NAME || 'Admin User',
        role: 'super_admin',
        isActive: true,
      });
      await admin.save();
      console.log('✅ Created default admin for blog author');
    }

    let created = 0;
    let skipped = 0;
    for (const d of blogsData) {
      const slug = generateSlug(d.title);
      const exists = await Blog.findOne({ slug });
      if (exists) {
        console.log(`⚠️  Blog "${d.title}" exists. Skipping.`);
        skipped++;
        continue;
      }
      const blog = new Blog({
        ...d,
        slug,
        author: admin._id,
      });
      await blog.save();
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

seedBlogs();
