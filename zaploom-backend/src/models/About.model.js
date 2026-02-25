/**
 * About Model - singleton for About page content
 */

const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema(
    {
        heroTitle: { type: String, default: 'Empowering Your Business with Cutting-Edge Technology', trim: true },
        heroDescription: { type: String, default: 'We craft intelligent web, mobile, and AI-powered solutions that drive growth and transform your digital presence.', trim: true },
        heroImage: { type: String, default: '' },
        heroButtonText: { type: String, default: 'Start Exploring' },
        heroButtonLink: { type: String, default: '/about' },
        missionTitle: { type: String, default: 'Our Mission', trim: true },
        missionDescription: { type: String, default: 'To empower businesses with innovative digital solutions — from intelligent AI integrations and scalable web platforms to stunning UI/UX design and data-driven marketing strategies — enabling our clients to thrive in an ever-evolving digital landscape.', trim: true },
        missionImage: { type: String, default: '' },
        missionPoints: [{ type: String, trim: true }],
        whyChooseUsTitle: { type: String, default: 'Why Choose Us', trim: true },
        whyChooseUsSubtitle: { type: String, default: "We're Your Partner in Your Success", trim: true },
        whyChooseUsPoints: {
            type: [String],
            default: [
                'AI-Driven Innovation: Pioneering intelligent solutions using LLMs and predictive analytics.',
                'Scalable Ecosystems: Building robust web and mobile platforms that grow with you.',
                'Data-Driven Intelligence: Transforming complex data into actionable strategic insights.',
                'Bespoke Software Solutions: Tailoring CRM, SaaS, and ERP systems for your needs.',
                'Premium Design & UX: Delivering sophisticated aesthetics with seamless engagement.',
                'Strategic Growth Partnership: Bridging the gap between engineering and growth.',
            ],
        },
        whyChooseUsImage: { type: String, default: '' },
        teamMembers: [
            {
                name: { type: String, trim: true },
                role: { type: String, trim: true },
                image: { type: String, default: '' },
                socialLinks: {
                    facebook: { type: String, default: '#' },
                    twitter: { type: String, default: '#' },
                    instagram: { type: String, default: '#' },
                    linkedin: { type: String, default: '#' },
                },
            },
        ],
        stats: [
            {
                label: { type: String, trim: true },
                value: { type: String, trim: true },
            },
        ],
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('About', aboutSchema);
