/**
 * Add BDEA Portfolio
 * Usage: node src/scripts/addBDEA.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio.model');
const env = require('../config/env');

const bdeaData = {
    title: 'BDEA — Bhartiya Driver Ekta Association App',
    subtitle: 'Lead Flutter Developer',
    summary: 'A community-driven digital gateway for Indian drivers to access benefits, stay informed, and connect with the Bhartiya Driver Ekta Association.',
    description: `🚀 Introduction
The Bhartiya Driver Ekta Association (BDEA) app was created for a community-driven organization dedicated to Indian drivers. Its primary mission is to support and unite drivers by providing information, services, and access to facilities nationwide.

The app was developed to provide registered members with a digital gateway to interact with the organization, access benefits, and stay informed about events and policies.

🎯 Problem Statement
Before BDEA’s app, the organization managed member data and announcements through manual processes, WhatsApp groups, and physical office visits. This caused several issues:
Delayed member approvals and communication gaps
No centralized platform to showcase services or highlight news
Inability to share updates and media efficiently
Lack of real-time member verification or dynamic content control
The need was clear: a centralized, digital solution for both users and administrators.

🧩 Solution
We developed a robust, multifunctional Flutter-based mobile application that supports both Android and iOS. The app includes modules for registration, news, media galleries, organizational information, and multilingual support.

🧠 App Features (User Side)
📝 Registration with admin approval flow
🎞️ Banner highlights & gallery
🧾 About Us, Facilities, Offices, and News
🌍 Multi-language support via easy_localization
👤 View member list & connect via call/message
🔗 Social media integration
🗺️ Google Maps-based office locator

🔐 Admin Features
✅ Approve/Reject member registrations with rejection reasons
👥 Full member list management (edit, block)
🧩 Add/edit dynamic content: banners, facilities, locations, leaders, news, etc.

🔧 Technologies Used
Frontend: Flutter 2.2, Dart
Backend: Node.js REST API
Database: MongoDB
Auth & Messaging: Firebase Authentication, Cloud Messaging
Storage: SharedPreferences, Cloud Firestore for dynamic content

🧱 Architecture
State Management: setState (used throughout the app)
RESTful API integration via dio
Admin-managed master content using a secure API backend
Modular UI with separation of concern for each feature tab

⚙️ Technical Highlights
🔌 Node.js + MongoDB Backend
Built a custom REST API to handle member data, approvals, media uploads, and dynamic content. MongoDB ensures flexible data modeling and smooth integration with admin workflows.

🧭 Multi-language UI
Used easy_localization for seamless switching between Indian languages—improving accessibility for regional users.

📸 Dynamic Content System
Admin-controlled data like news, images, facilities, and banners is fully editable through the backend and fetched dynamically in the app.

🖼️ Media & Maps
Used image_picker, photo_view, and youtube_player_flutter for rich media support. google_maps_flutter and maps_launcher for interactive directions to offices.

📈 Outcomes
✅ Reduced manual efforts and onboarding delays for thousands of drivers
✅ Digitized an entire association’s membership and communication system
✅ Allowed real-time content updates and event promotions via admin panel
✅ Created a scalable backend with MongoDB and Node.js for future modules
✅ Supported users across language barriers and technical limitations

🎓 Learnings & Reflections
✅ What I Learned
Full-stack integration of Flutter frontend with Node.js + MongoDB backend
Building admin-managed, dynamic apps using API + Firebase hybrid models
Effective use of setState for smaller projects, while planning for future migration to more scalable state solutions

🔁 What I’d Do Differently
Replace setState with Provider or Bloc for better scalability
Add role-based login and permissions
Implement analytics dashboards for admin users
Add real-time chat or announcements module using WebSocket or Firebase Realtime Database`,
    points: [
        'Lead Flutter Developer',
        'Tech Stack: Flutter 2.2.x, Dart 2.x, Firebase, SharedPreferences, Dio',
        'Platform: Android, iOS',
        'Backend: Node.js + MongoDB'
    ],
    category: 'Mobile App',
    order: 2,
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

        console.log(`🚀 Adding project: ${bdeaData.title}...`);
        const project = await Portfolio.create(bdeaData);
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
