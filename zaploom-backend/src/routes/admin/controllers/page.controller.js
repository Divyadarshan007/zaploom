/**
 * Page Controller
 */

const Page = require('../../../models/Page.model');
const { success, error } = require('../../../utils/response');
const {
  getPaginationParams,
  formatPaginationResponse,
  generateSlug,
  generateUniqueSlug,
} = require('../../../utils/helpers');

const createPage = async (req, res) => {
  try {
    const { title, content, status, metaTitle, metaDescription } = req.body;
    const baseSlug = generateSlug(title);
    const slug = await generateUniqueSlug(baseSlug, (s) => Page.findOne({ slug: s }).then((x) => !!x));
    const page = new Page({
      title,
      slug,
      content,
      status: status || 'draft',
      metaTitle: metaTitle || '',
      metaDescription: metaDescription || '',
    });
    await page.save();
    return success(res, 'Page created successfully', { page }, 201);
  } catch (err) {
    console.error('Create Page Error:', err);
    if (err.code === 11000) return error(res, 'Page with this slug already exists', 400);
    if (err.name === 'ValidationError') return error(res, Object.values(err.errors).map((e) => e.message).join(', '), 400);
    return error(res, 'Failed to create page');
  }
};

const getPages = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { status, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (search) query.$or = [{ title: { $regex: search, $options: 'i' } }, { content: { $regex: search, $options: 'i' } }];
    const [pages, total] = await Promise.all([
      Page.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Page.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(pages, page, limit, total);
    return success(res, 'Pages retrieved successfully', { pages: data, ...pagination });
  } catch (err) {
    console.error('Get Pages Error:', err);
    return error(res, 'Failed to retrieve pages');
  }
};

const getPageById = async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return error(res, 'Page not found', 404);
    return success(res, 'Page retrieved successfully', { page });
  } catch (err) {
    console.error('Get Page Error:', err);
    if (err.name === 'CastError') return error(res, 'Invalid page ID', 400);
    return error(res, 'Failed to retrieve page');
  }
};

const updatePage = async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return error(res, 'Page not found', 404);
    const { title, content, status, metaTitle, metaDescription } = req.body;
    if (title && title !== page.title) {
      const baseSlug = generateSlug(title);
      page.slug = await generateUniqueSlug(baseSlug, (s) =>
        Page.findOne({ slug: s, _id: { $ne: page._id } }).then((x) => !!x)
      );
      page.title = title;
    }
    if (content !== undefined) page.content = content;
    if (status !== undefined) page.status = status;
    if (metaTitle !== undefined) page.metaTitle = metaTitle;
    if (metaDescription !== undefined) page.metaDescription = metaDescription;
    await page.save();
    return success(res, 'Page updated successfully', { page });
  } catch (err) {
    console.error('Update Page Error:', err);
    if (err.name === 'CastError') return error(res, 'Invalid page ID', 400);
    if (err.code === 11000) return error(res, 'Page with this slug already exists', 400);
    return error(res, 'Failed to update page');
  }
};

const deletePage = async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return error(res, 'Page not found', 404);
    await Page.findByIdAndDelete(req.params.id);
    return success(res, 'Page deleted successfully');
  } catch (err) {
    console.error('Delete Page Error:', err);
    if (err.name === 'CastError') return error(res, 'Invalid page ID', 400);
    return error(res, 'Failed to delete page');
  }
};

module.exports = { createPage, getPages, getPageById, updatePage, deletePage };
