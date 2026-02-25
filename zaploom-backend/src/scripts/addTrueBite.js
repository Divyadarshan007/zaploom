/**
 * Add TrueBite Portfolio with Full Description
 * Usage: node src/scripts/addTrueBite.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio.model');
const env = require('../config/env');

const trueBiteData = {
    title: 'TrueBite: AI Food Scanner & Health Analyzer',
    subtitle: 'Lead Flutter Developer',
    summary: 'TrueBite AI is a smart food companion app designed to help users decode the health impact of packaged food using Gemini AI.',
    description: `🚀 Introduction
TrueBite AI is a smart food companion app designed to help users decode the health impact of packaged food. With just two images — one of the ingredients and one of the nutrition label — the app uses Gemini AI to analyze the content and return clear, actionable insights.

TrueBite AI is ideal for health-conscious shoppers, fitness enthusiasts, and individuals with dietary restrictions who want a quick and reliable way to understand what’s inside their food.

🎯 Problem Statement
Most consumers struggle to interpret complex ingredient lists and nutritional values on packaged food. Common challenges include:
Long, technical ingredient names
Hidden additives or allergens
Lack of understanding of food processing levels
Difficulty comparing food products on health metrics
There was a need for a tool that could scan, analyze, and explain this information in a human-friendly way.

🧩 Solution
🧪 App Features
📸 Upload Ingredient Image
🧾 Upload Nutrition Label Image
🤖 AI-Powered Analysis using Gemini
🟩 Nutri-Score (A to E grading system)
🔬 NOVA Score (Processing level categorization)
💯 Food Score (0 to 100 based on health impact)
🏷️ Food Tags (Vegan, Palm oil free, etc.)
🧠 Detailed Ingredient & Nutrition Breakdown

🔧 Key Technologies Used
Flutter (v3.32.7) & Dart (v3.8.1)
Gemini API for AI analysis
flutter_bloc, get_it, dartz for state management and dependency injection
image_picker & image_cropper for clean user input
go_router for navigation
photo_view, lottie, top_snackbar_flutter for rich UI/UX interactions

🧱 Architecture
The app is built using a clean architecture approach with:
BLoC pattern for predictable state management
Dependency Injection with get_it
Modular routing using go_router
Service layer for API interaction and model transformation

⚙️ Technical Highlights
📡 Gemini API Integration
The heart of the app lies in its AI-driven processing. The Gemini API takes text extracted from uploaded images and produces:
Nutrition scores
Warnings on harmful additives
Explanations of ingredient effects on health
Dietary tag identification (Vegan, Gluten-Free, etc.)

🖼️ Image Handling
Used image_picker + image_cropper for capturing clear label images, and photo_view for zooming and verifying scanned content before analysis.

💾 Offline Experience
While real-time AI processing requires connectivity, the app ensures graceful fallback using connectivity checkers, top snackbar alerts, and cached screens.

🎨 UI/UX Considerations
Animated loading via lottie
Minimal text UI, icon-heavy design
Snackbars for immediate feedback
go_router for clean screen transitions and parameter passing

📈 Outcomes
✅ Delivered an intelligent app that simplifies food label understanding
✅ Enables users to make better dietary choices in seconds
✅ Helped test real-world integration of Gemini AI in mobile Flutter apps
✅ Created a portable and extensible architecture for future AI-health apps

🎓 Learnings & Reflections
✅ What I Learned
Integrating and fine-tuning Gemini AI response formatting
Building a highly modular and testable architecture using BLoC and DI
Fine-tuning UX to encourage trust and repeated usage
Handling image quality, OCR optimization, and network failures gracefully

🔁 What I’d Do Differently
Add OCR preprocessing layer for better input to Gemini
Support multi-language label interpretation
Introduce user profile and history tracking
Integrate a barcode scanner for direct product lookup`,
    points: [
        'Lead Flutter Developer',
        'Tech Stack: Flutter, Dart, Gemini API, flutter_bloc, get_it',
        'Platform: Android, iOS',
        'Source Code: Github'
    ],
    category: 'Mobile App',
    order: 1,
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

        console.log(`🚀 Adding project: ${trueBiteData.title}...`);
        const project = await Portfolio.create(trueBiteData);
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
