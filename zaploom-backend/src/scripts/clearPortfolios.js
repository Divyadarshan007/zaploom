/**
 * Clear Portfolio Data
 * Usage: node src/scripts/clearPortfolios.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio.model');
const env = require('../config/env');

const clearPortfolios = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        console.log('🗑️  Deleting all portfolios...');
        const result = await Portfolio.deleteMany({});
        console.log(`✅ Deleted ${result.deletedCount} portfolios.`);

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        await mongoose.connection.close();
        process.exit(1);
    }
};

clearPortfolios();
