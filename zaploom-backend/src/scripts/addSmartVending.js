/**
 * Add Smart Vending Portfolio
 * Usage: node src/scripts/addSmartVending.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio.model');
const env = require('../config/env');

const smartVendingData = {
    title: 'Smart Vending & Food Ordering App',
    subtitle: 'Lead Flutter Developer',
    summary: 'A complete end-to-end mobile solution for smart vending, allowing users to remotely order, pay securely with Stripe, and collect via QR code.',
    description: `🚀 Introduction
This project involved building a complete cross-platform mobile solution (Android & iOS) for a vending business. It included:

User App: For browsing and ordering food, making secure payments, and scanning a QR code at the vending machine to dispense items.
Machine App: For machine-side management like dispensing, checking balance, syncing logs, and offline functionality.

Together, they created a contactless, smart vending system powered by mobile devices.

🎯 The Challenge
The client needed an end-to-end mobile solution to:
Let users order food remotely, pay online, and collect it with minimal effort
Enable vending machines to recognize QR codes and dispense items on scan
Reduce technician dependency on manual input
Ensure offline operation with fallback mechanisms
Integrate with a secure payment gateway (Stripe)

🧩 The Solution
We delivered a Flutter-based Android & iOS app system with the following architecture:
Stripe Integration for seamless, secure online payments
Firebase push notification
Sentry for error handling
Socket.io for real-time updates across devices
Hive for offline access and sync retries
flutter_libserialport & usb_serial for hardware-level communication with the vending machine (Android-only)

⚙️ Technical Implementation
🔌 Serial Port Integration
Used flutter_libserialport on Android devices to communicate with vending machine hardware over USB OTG, enabling real-time control for technicians.

📸 QR Code Dispensing
Each user order generates a unique QR code. Scanning this code at the machine triggers the dispense action via serial commands.

💳 Stripe Payment Integration
Integrated the Stripe payment gateway with full support for:
Secure tokenized payments
Webhooks for payment verification
Handling declined or failed transactions gracefully

📬 Notifications
Used Firebase Cloud Messaging (FCM) and OneSignal for sending real-time order updates and reminders to users.

🔁 Real-Time & Offline Support
Socket-based updates for machine status and order
Hive-powered local caching and sync recovery mechanisms
Sync queued logs to Firebase when the network resumes

📈 Business Impact
✅ Enabled a fully contactless vending workflow
✅ Reduced technician involvement by 70%
✅ Improved user satisfaction through real-time notifications and smooth QR collection
✅ Secured cashless transactions via Stripe
✅ Scalable for use across multiple vending points and franchises

🎓 Key Learnings
Deepened expertise in multi-platform Flutter development (Android & iOS)
Implemented Stripe integration using best practices for mobile payments
Built a fault-tolerant architecture with offline-first design + real-time sync
Successfully bridged the gap between mobile UX and physical device communication

🔚 Final Thoughts
This project proved the power of Flutter to build robust, production-ready apps that seamlessly integrate software, hardware, and secure financial systems. It also highlighted how thoughtful architecture can make a single codebase work for both industrial operators and everyday users.`,
    points: [
        'Lead Flutter Developer',
        'Tech Stack: Flutter, Dart, Serial Port, Stripe, Socket.io, BLoc',
        'Platform: Android, iOS',
        'Hardware integration for automated vending machine control'
    ],
    category: 'Mobile App',
    order: 5,
    isActive: true,
    status: 'published',
    playStoreLink: '#',
    appStoreLink: '#',
    websiteLink: '#',
    readMoreLink: '#',
    featured: true
};

const addProject = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        console.log(`🚀 Adding project: ${smartVendingData.title}...`);
        const project = await Portfolio.create(smartVendingData);
        console.log(`✅ Project added successfully with ID: ${project._id}`);

        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err);
        await mongoose.connection.close();
        process.exit(1);
    }
};

addProject();
