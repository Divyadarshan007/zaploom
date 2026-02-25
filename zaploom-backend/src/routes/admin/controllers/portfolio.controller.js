/**
 * Portfolio Controller
 */

const Portfolio = require('../../../models/Portfolio.model');
const { success, error } = require('../../../utils/response');
const { getPaginationParams, formatPaginationResponse } = require('../../../utils/helpers');

const createPortfolio = async (req, res) => {
    try {
        const { title, subtitle, summary, description, points, image, playStoreLink, appStoreLink, readMoreLink, websiteLink, category, order, isActive, featured, status } = req.body;
        const portfolio = new Portfolio({
            title,
            subtitle: subtitle || '',
            summary: summary || '',
            description: description || '',
            points: points || [],
            image: image || '',
            playStoreLink: playStoreLink || '#',
            appStoreLink: appStoreLink || '#',
            readMoreLink: readMoreLink || '#',
            websiteLink: websiteLink || '#',
            category: category || '',
            order: order || 0,
            isActive: isActive !== undefined ? isActive : true,
            featured: featured !== undefined ? featured : false,
            status: status || 'draft',
        });
        await portfolio.save();
        return success(res, 'Portfolio created successfully', { portfolio }, 201);
    } catch (err) {
        console.error('Create Portfolio Error:', err);
        if (err.name === 'ValidationError') return error(res, Object.values(err.errors).map((e) => e.message).join(', '), 400);
        return error(res, 'Failed to create portfolio');
    }
};

const getPortfolios = async (req, res) => {
    try {
        const { page, limit, skip } = getPaginationParams(req.query);
        const { status, search } = req.query;
        const query = {};
        if (status) query.status = status;
        if (search) query.$or = [{ title: { $regex: search, $options: 'i' } }, { summary: { $regex: search, $options: 'i' } }];
        const [portfolios, total] = await Promise.all([
            Portfolio.find(query).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit),
            Portfolio.countDocuments(query),
        ]);
        const { data, pagination } = formatPaginationResponse(portfolios, page, limit, total);
        return success(res, 'Portfolios retrieved successfully', { portfolios: data, ...pagination });
    } catch (err) {
        console.error('Get Portfolios Error:', err);
        return error(res, 'Failed to retrieve portfolios');
    }
};

const getPortfolioById = async (req, res) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);
        if (!portfolio) return error(res, 'Portfolio not found', 404);
        return success(res, 'Portfolio retrieved successfully', { portfolio });
    } catch (err) {
        console.error('Get Portfolio Error:', err);
        if (err.name === 'CastError') return error(res, 'Invalid portfolio ID', 400);
        return error(res, 'Failed to retrieve portfolio');
    }
};

const updatePortfolio = async (req, res) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);
        if (!portfolio) return error(res, 'Portfolio not found', 404);
        const { title, subtitle, summary, description, points, image, playStoreLink, appStoreLink, readMoreLink, websiteLink, category, order, isActive, featured, status } = req.body;
        if (title !== undefined) portfolio.title = title;
        if (subtitle !== undefined) portfolio.subtitle = subtitle;
        if (summary !== undefined) portfolio.summary = summary;
        if (description !== undefined) portfolio.description = description;
        if (points !== undefined) portfolio.points = points;
        if (image !== undefined) portfolio.image = image;
        if (playStoreLink !== undefined) portfolio.playStoreLink = playStoreLink;
        if (appStoreLink !== undefined) portfolio.appStoreLink = appStoreLink;
        if (readMoreLink !== undefined) portfolio.readMoreLink = readMoreLink;
        if (websiteLink !== undefined) portfolio.websiteLink = websiteLink;
        if (category !== undefined) portfolio.category = category;
        if (order !== undefined) portfolio.order = order;
        if (isActive !== undefined) portfolio.isActive = isActive;
        if (featured !== undefined) portfolio.featured = featured;
        if (status !== undefined) portfolio.status = status;
        await portfolio.save();
        return success(res, 'Portfolio updated successfully', { portfolio });
    } catch (err) {
        console.error('Update Portfolio Error:', err);
        if (err.name === 'CastError') return error(res, 'Invalid portfolio ID', 400);
        return error(res, 'Failed to update portfolio');
    }
};

const deletePortfolio = async (req, res) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);
        if (!portfolio) return error(res, 'Portfolio not found', 404);
        await Portfolio.findByIdAndDelete(req.params.id);
        return success(res, 'Portfolio deleted successfully');
    } catch (err) {
        console.error('Delete Portfolio Error:', err);
        if (err.name === 'CastError') return error(res, 'Invalid portfolio ID', 400);
        return error(res, 'Failed to delete portfolio');
    }
};

module.exports = { createPortfolio, getPortfolios, getPortfolioById, updatePortfolio, deletePortfolio };
