/**
 * Add Swikalp Portfolio
 * Usage: node src/scripts/addSwikalp.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio.model');
const env = require('../config/env');

const swikalpData = {
    title: 'Swikalp — Category-Based Quiz Game App',
    subtitle: 'Lead Flutter Developer',
    summary: 'A sleek, fast, and offline-capable category-based quiz application designed for casual learners and quiz enthusiasts.',
    description: `🚀 Introduction
Swikalp is a mobile quiz game built for casual learners and quiz enthusiasts, designed to deliver a smooth and intuitive category-based quiz experience.

Developed in early 2020, this was one of my earliest Flutter projects focused on simplicity, fast performance, and offline accessibility during a time when Flutter itself was still maturing.

🎯 Problem Statement
Many quiz apps in the market either:
Focus on fixed topics with limited updates
Lack of performance and visual appeal
Do not support offline play or progress saving
Miss a structured, category-wise learning approach

The goal was to build a sleek, fast, and offline-capable quiz app where users can:
Select from a variety of categories
Attempt quizzes with different difficulty levels
Track performance over time

🧩 Solution
We developed Swikalp, a cross-platform quiz app built with Flutter, supporting a clean user experience, offline storage, and quiz categorization.

✨ App Features
🗂️ Select quizzes by topic/category
🧠 Randomized question sets for each attempt
📊 View past scores and performance breakdown
📲 Offline-first experience with fast local loading
✅ Simple, responsive UI for all age groups

🔧 Key Technologies Used
Flutter & Dart (beta channel at the time)
Provider for state management
Hive for local data storage
Intl for date/time formatting

🧱 Architecture
Simple but modular code structure: separation of logic, UI, and data
ChangeNotifierProvider used to manage quiz state across screens
Local data persisted using Hive with a minimal database schema

⚙️ Technical Highlights
📥 Offline Quiz Support
All quiz data was stored locally using Hive. The app could function without an internet connection, ensuring accessibility in remote or low-bandwidth areas.

🔁 Question Randomization
Quiz logic was built to fetch a unique subset of questions from the selected category every time, ensuring no repetition.

🧾 Result Tracking
Each completed quiz session is logged locally with a timestamp, score, and question breakdown. Useful for self-assessment.

🖼️ UI/UX Decisions
Used flutter_screenutil for responsive design
Included subtle animations for question transitions
Implemented color-coded answer feedback (correct/incorrect)

🔔 Notifications (Optional)
Firebase or local notifications to remind users of daily quiz challenges or leaderboard updates.

📈 Outcomes
✅ Users spent 2x longer per session due to engaging UI and randomized quizzes
✅ Improved user retention by adding offline support
✅ Lightweight architecture and local storage helped achieve <10MB APK size
✅ Designed the system for easy integration of new quiz categories via Firebase or a future admin panel

🎓 Learnings & Reflections
✅ What I Learned:
How to build gamified experiences in Flutter that are lightweight and fast
Efficient use of Hive for structured offline data without compromising performance
Importance of smooth UI transitions in quiz-based apps to maintain user engagement
How to structure Flutter codebases for feature scalability

🔁 What I’d Do Differently:
Add multiplayer or challenge mode in V2
Integrate achievements and leaderboard with Firebase
Build a web admin dashboard to upload/manage quizzes in real time`,
    points: [
        'Lead Flutter Developer',
        'Tech Stack: Flutter, Dart, Provider, FCM, intl',
        'Platform: Android, iOS',
        'Offline-first with Hive local storage'
    ],
    category: 'Mobile App',
    order: 3,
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

        console.log(`🚀 Adding project: ${swikalpData.title}...`);
        const project = await Portfolio.create(swikalpData);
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
