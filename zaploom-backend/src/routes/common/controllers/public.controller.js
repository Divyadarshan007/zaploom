/**
 * Public Controller - view-only endpoints
 */

const Blog = require('../../../models/Blog.model');
const Testimonial = require('../../../models/Testimonial.model');
const Page = require('../../../models/Page.model');
const Service = require('../../../models/Service.model');
const Portfolio = require('../../../models/Portfolio.model');
const About = require('../../../models/About.model');
const Team = require('../../../models/Team.model');
const ContactSubmission = require('../../../models/ContactSubmission.model');
const SiteSettings = require('../../../models/SiteSettings.model');
const { success, error } = require('../../../utils/response');
const { getPaginationParams, formatPaginationResponse } = require('../../../utils/helpers');

const getPublishedBlogs = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { search } = req.query;
    const query = { status: 'published' };
    if (search) query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
    const [blogs, total] = await Promise.all([
      Blog.find(query).select('-content').populate('author', 'name').sort({ publishedAt: -1, createdAt: -1 }).skip(skip).limit(limit),
      Blog.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(blogs, page, limit, total);
    return success(res, 'Blogs retrieved successfully', { blogs: data, ...pagination });
  } catch (err) {
    console.error('Get Published Blogs Error:', err);
    return error(res, 'Failed to retrieve blogs');
  }
};

const getPublishedBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, status: 'published' }).populate('author', 'name email');
    if (!blog) return error(res, 'Blog post not found', 404);
    return success(res, 'Blog post retrieved successfully', blog);
  } catch (err) {
    console.error('Get Published Blog Error:', err);
    return error(res, 'Failed to retrieve blog post');
  }
};

const getActiveTestimonials = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const query = { isActive: true };
    const [testimonials, total] = await Promise.all([
      Testimonial.find(query).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit),
      Testimonial.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(testimonials, page, limit, total);
    return success(res, 'Testimonials retrieved successfully', { testimonials: data, ...pagination });
  } catch (err) {
    console.error('Get Active Testimonials Error:', err);
    return error(res, 'Failed to retrieve testimonials');
  }
};

const getPublishedPages = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { search } = req.query;
    const query = { status: 'published' };
    if (search) query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ];
    const [pages, total] = await Promise.all([
      Page.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Page.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(pages, page, limit, total);
    return success(res, 'Pages retrieved successfully', { pages: data, ...pagination });
  } catch (err) {
    console.error('Get Published Pages Error:', err);
    return error(res, 'Failed to retrieve pages');
  }
};

const getPublishedPageBySlug = async (req, res) => {
  try {
    const page = await Page.findOne({ slug: req.params.slug, status: 'published' });
    if (!page) return error(res, 'Page not found', 404);
    return success(res, 'Page retrieved successfully', page);
  } catch (err) {
    console.error('Get Published Page Error:', err);
    return error(res, 'Failed to retrieve page');
  }
};

// ===== NEW PUBLIC ENDPOINTS =====

const getActiveServices = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const query = { status: 'published' };
    const [services, total] = await Promise.all([
      Service.find(query).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit),
      Service.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(services, page, limit, total);
    return success(res, 'Services retrieved successfully', { services: data, ...pagination });
  } catch (err) {
    console.error('Get Active Services Error:', err);
    return error(res, 'Failed to retrieve services');
  }
};

const getActivePortfolios = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const query = { isActive: true, status: 'published' };
    const [portfolios, total] = await Promise.all([
      Portfolio.find(query).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit),
      Portfolio.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(portfolios, page, limit, total);
    return success(res, 'Portfolios retrieved successfully', { portfolios: data, ...pagination });
  } catch (err) {
    console.error('Get Active Portfolios Error:', err);
    return error(res, 'Failed to retrieve portfolios');
  }
};

const getPortfolioById = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ _id: req.params.id, isActive: true, status: 'published' });
    if (!portfolio) return error(res, 'Portfolio not found', 404);
    return success(res, 'Portfolio retrieved successfully', portfolio);
  } catch (err) {
    console.error('Get Portfolio Error:', err);
    if (err.name === 'CastError') return error(res, 'Invalid portfolio ID', 400);
    return error(res, 'Failed to retrieve portfolio');
  }
};

const getAboutData = async (req, res) => {
  try {
    let about = await About.findOne();
    return success(res, 'About data retrieved successfully', { about: about || null });
  } catch (err) {
    console.error('Get About Data Error:', err);
    return error(res, 'Failed to retrieve about data');
  }
};

const getActiveTeam = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const query = { isActive: true };
    const [teamMembers, total] = await Promise.all([
      Team.find(query).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit),
      Team.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(teamMembers, page, limit, total);
    return success(res, 'Team members retrieved successfully', { teamMembers: data, ...pagination });
  } catch (err) {
    console.error('Get Active Team Error:', err);
    return error(res, 'Failed to retrieve team members');
  }
};

const submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, organization, message } = req.body;
    if (!name || !email || !message) {
      return error(res, 'Name, email, and message are required', 400);
    }
    const contact = new ContactSubmission({
      name,
      email,
      phone: phone || '',
      organization: organization || '',
      message,
    });
    await contact.save();
    return success(res, 'Your message has been sent successfully!', { contact }, 201);
  } catch (err) {
    console.error('Submit Contact Error:', err);
    if (err.name === 'ValidationError') return error(res, Object.values(err.errors).map((e) => e.message).join(', '), 400);
    return error(res, 'Failed to submit contact form');
  }
};

const getSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) return success(res, 'Settings retrieved successfully', { settings: null });
    return success(res, 'Settings retrieved successfully', settings);
  } catch (err) {
    console.error('Get Site Settings Error:', err);
    return error(res, 'Failed to retrieve settings');
  }
};

module.exports = {
  getPublishedBlogs,
  getPublishedBlogBySlug,
  getActiveTestimonials,
  getPublishedPages,
  getPublishedPageBySlug,
  getActiveServices,
  getActivePortfolios,
  getPortfolioById,
  getAboutData,
  getActiveTeam,
  submitContactForm,
  getSiteSettings,
};
