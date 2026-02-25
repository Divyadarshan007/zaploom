/**
 * Add CareRockets Portfolio
 * Usage: node src/scripts/addCareRockets.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio.model');
const env = require('../config/env');

const careRocketsData = {
    title: 'CareRockets 🚀 — Nursing Career & Community App',
    subtitle: 'Lead Flutter Developer',
    summary: 'A cross-platform mobile app for nursing professionals in Germany, combining career discovery, real-time recruitment, and social networking.',
    description: `🚀 Introduction
CareRockets is a cross-platform mobile app built specifically for nursing professionals in Germany. It combines career discovery, real-time recruitment, and a social networking experience, allowing nurses to connect, share, and grow their careers in one place.

What makes it unique? Instead of nurses applying to employers, employers apply to nurses, flipping the traditional job-seeking model.

🎯 Problem Statement
Nurses often face the following challenges in their career journey:
Overwhelming job portals with irrelevant roles
No direct communication with employers
Limited visibility into healthcare organizations
Lack of platforms to express opinions or share stories
Fragmented apps for social, job, and messaging features

The goal was to unify these workflows in one app: job search, professional networking, and real-time communication.

🧩 The Solution
We developed a feature-rich, scalable mobile app using Flutter that allows:
Nurses to build professional profiles and receive personalized job offers
Employers to find relevant candidates and initiate conversations
Users to post images, videos, and anonymous thoughts
Real-time messaging and notifications
A highly interactive feed to drive community engagement

Key Technologies Used:
Flutter & Dart
Firebase Suite (Analytics, Crashlytics, Messaging, Remote Config)
Laravel Echo + WebSockets
Dio (API), Sentry (Monitoring), GetX (State management), Firebase Dynamic Links
Video/image sharing, maps, localization, and social logins

Architecture & Patterns:
Modular architecture with GetX for state and route management
Real-time communication with Laravel Echo + socket_io_client
Media handling for feed and chat
Remote-config-driven dynamic UI
Cross-platform shared codebase for Android and iOS

⚙️ Technical Highlights
💬 Real-Time Chat with WebSockets
Integrated Laravel Echo + socket_io_client for WebSocket-based employer/user communication
Supports instant typing indicators, message delivery status, and chat history sync

📡 Notifications
Firebase Cloud Messaging + Local Notifications for post interactions, job matches, chat updates, and admin broadcasts

🖼️ Media Sharing
Feed posts and chat allow image/video upload using image_picker, video_player, chewie, and just_audio
Support for anonymous posting, video previews, and media playback with custom controls

🌍 Localization & Dynamic Content
Multi-language support via flutter_localization
Remote UI changes via Firebase Remote Config
Deep links for job offers and employer profiles via firebase_dynamic_links, uni_links

🧭 Navigation & UX Enhancements
Smooth routing with GetX, modals with modal_bottom_sheet, and deep link-aware stacks
Engaging UI with lottie, carousel_slider, sticky_headers, expandable_page_view, and flutter_widget_from_html

🔒 Authentication & Tracking
OAuth logins: Google, Facebook, Apple, LinkedIn
Analytics via firebase_analytics, crash monitoring via sentry_flutter and firebase_crashlytics
App version tracking and update prompts using package_info_plus, version, and in_app_review

📈 Outcomes
✅ Over 50,000+ nursing professionals registered
✅ 3,000+ healthcare organizations onboarded
✅ High engagement across the feed and messaging modules
✅ Improved employer-candidate communication speed via 1-click offers and chat
✅ Centralized platform that replaces fragmented workflows across job search, social, and career development

🎓 Learnings & Reflections
✅ What I Learned:
How to scale a large real-time application with high concurrency and content variety
Designing social + professional UX for healthcare — a traditionally offline, conservative domain
Effective use of remote config and Firebase to manage dynamic UI changes without releases
Crafting a modular architecture to manage feeds, chats, jobs, employers, and profiles independently

🔁 What I’d Do Differently:
Introduce feature flags earlier to improve testing and deployment control
Implement offline-first feed caching to support low-connectivity environments
Explore automated content moderation tools for user-generated media`,
    points: [
        'Lead Flutter Developer',
        'Tech Stack: Flutter, Dart, GetX, Firebase, Socket.io, Sentry, Dio',
        'Platform: Android, iOS',
        'Real-time recruitment model with WebSocket chat and community feed'
    ],
    category: 'Mobile App',
    order: 4,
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

        console.log(`🚀 Adding project: ${careRocketsData.title}...`);
        const project = await Portfolio.create(careRocketsData);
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
