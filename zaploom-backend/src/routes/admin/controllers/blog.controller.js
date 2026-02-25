/**
 * Blog Controller
 */

const Blog = require('../../../models/Blog.model');
const { success, error } = require('../../../utils/response');
const {
  getPaginationParams,
  formatPaginationResponse,
  generateSlug,
  generateUniqueSlug,
} = require('../../../utils/helpers');

const createBlog = async (req, res) => {
  try {
    const {
      title,
      slug: bodySlug,
      content,
      excerpt,
      description,
      category,
      featuredImage,
      status,
      metaTitle,
      metaDescription,
      metaKeywords,
      authorBio,
      authorImage,
      ctaHeading,
      ctaDescription,
      ctaPrimaryLabel,
      ctaPrimaryHref,
      ctaSecondaryLabel,
      ctaSecondaryHref,
    } = req.body;
    const slugToUse = (typeof bodySlug === 'string' && bodySlug.trim()) ? bodySlug.trim().toLowerCase() : null;
    const baseSlug = slugToUse || generateSlug(title);
    const slug = await generateUniqueSlug(baseSlug, (s) => Blog.findOne({ slug: s }).then((x) => !!x));
    const desc = (typeof description === 'string' && description.trim()) ? description.trim() : '';
    const ex = (typeof excerpt === 'string' && excerpt.trim()) ? excerpt.trim() : desc;
    const blog = new Blog({
      title,
      slug,
      content,
      excerpt: ex,
      description: desc,
      category: category || '',
      featuredImage: featuredImage || '',
      author: req.adminId,
      authorBio: authorBio || '',
      authorImage: authorImage || '',
      ctaHeading: ctaHeading || '',
      ctaDescription: ctaDescription || '',
      ctaPrimaryLabel: ctaPrimaryLabel || '',
      ctaPrimaryHref: ctaPrimaryHref || '',
      ctaSecondaryLabel: ctaSecondaryLabel || '',
      ctaSecondaryHref: ctaSecondaryHref || '',
      status: status || 'draft',
      metaTitle: metaTitle || '',
      metaDescription: metaDescription || '',
      metaKeywords: Array.isArray(metaKeywords) ? metaKeywords : [],
      publishedAt: status === 'published' ? new Date() : null,
    });
    await blog.save();
    await blog.populate('author', 'name email');
    return success(res, 'Blog post created successfully', { blog }, 201);
  } catch (err) {
    console.error('Create Blog Error:', err);
    if (err.code === 11000) return error(res, 'Blog post with this slug already exists', 400);
    if (err.name === 'ValidationError') return error(res, Object.values(err.errors).map((e) => e.message).join(', '), 400);
    return error(res, 'Failed to create blog post');
  }
};

const getBlogs = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { status, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (search) query.$or = [{ title: { $regex: search, $options: 'i' } }, { content: { $regex: search, $options: 'i' } }];
    const [blogs, total] = await Promise.all([
      Blog.find(query).populate('author', 'name email').sort({ createdAt: -1 }).skip(skip).limit(limit),
      Blog.countDocuments(query),
    ]);
    const { data, pagination } = formatPaginationResponse(blogs, page, limit, total);
    return success(res, 'Blog posts retrieved successfully', { blogs: data, ...pagination });
  } catch (err) {
    console.error('Get Blogs Error:', err);
    return error(res, 'Failed to retrieve blog posts');
  }
};

const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'name email');
    if (!blog) return error(res, 'Blog post not found', 404);
    return success(res, 'Blog post retrieved successfully', { blog });
  } catch (err) {
    console.error('Get Blog Error:', err);
    if (err.name === 'CastError') return error(res, 'Invalid blog post ID', 400);
    return error(res, 'Failed to retrieve blog post');
  }
};

const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return error(res, 'Blog post not found', 404);
    const {
      title,
      slug: bodySlug,
      content,
      excerpt,
      description,
      category,
      featuredImage,
      status,
      metaTitle,
      metaDescription,
      metaKeywords,
      authorBio,
      authorImage,
      ctaHeading,
      ctaDescription,
      ctaPrimaryLabel,
      ctaPrimaryHref,
      ctaSecondaryLabel,
      ctaSecondaryHref,
    } = req.body;
    if (title && title !== blog.title) {
      const baseSlug = generateSlug(title);
      blog.slug = await generateUniqueSlug(baseSlug, (s) =>
        Blog.findOne({ slug: s, _id: { $ne: blog._id } }).then((x) => !!x)
      );
      blog.title = title;
    }
    if (bodySlug !== undefined && bodySlug !== blog.slug) {
      const slugToUse = (typeof bodySlug === 'string' && bodySlug.trim()) ? bodySlug.trim().toLowerCase() : null;
      if (slugToUse) {
        blog.slug = await generateUniqueSlug(slugToUse, (s) =>
          Blog.findOne({ slug: s, _id: { $ne: blog._id } }).then((x) => !!x)
        );
      }
    }
    if (content !== undefined) blog.content = content;
    if (description !== undefined) {
      blog.description = typeof description === 'string' ? description : '';
      if (excerpt === undefined) blog.excerpt = blog.description;
    }
    if (excerpt !== undefined) blog.excerpt = typeof excerpt === 'string' ? excerpt : '';
    if (category !== undefined) blog.category = category;
    if (featuredImage !== undefined) blog.featuredImage = featuredImage;
    if (status !== undefined) {
      blog.status = status;
      if (status === 'published' && !blog.publishedAt) blog.publishedAt = new Date();
    }
    if (metaTitle !== undefined) blog.metaTitle = metaTitle;
    if (metaDescription !== undefined) blog.metaDescription = metaDescription;
    if (metaKeywords !== undefined) blog.metaKeywords = Array.isArray(metaKeywords) ? metaKeywords : blog.metaKeywords;
    if (authorBio !== undefined) blog.authorBio = authorBio;
    if (authorImage !== undefined) blog.authorImage = authorImage;
    if (ctaHeading !== undefined) blog.ctaHeading = ctaHeading;
    if (ctaDescription !== undefined) blog.ctaDescription = ctaDescription;
    if (ctaPrimaryLabel !== undefined) blog.ctaPrimaryLabel = ctaPrimaryLabel;
    if (ctaPrimaryHref !== undefined) blog.ctaPrimaryHref = ctaPrimaryHref;
    if (ctaSecondaryLabel !== undefined) blog.ctaSecondaryLabel = ctaSecondaryLabel;
    if (ctaSecondaryHref !== undefined) blog.ctaSecondaryHref = ctaSecondaryHref;
    await blog.save();
    await blog.populate('author', 'name email');
    return success(res, 'Blog post updated successfully', { blog });
  } catch (err) {
    console.error('Update Blog Error:', err);
    if (err.name === 'CastError') return error(res, 'Invalid blog post ID', 400);
    if (err.code === 11000) return error(res, 'Blog post with this slug already exists', 400);
    return error(res, 'Failed to update blog post');
  }
};

const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return error(res, 'Blog post not found', 404);
    await Blog.findByIdAndDelete(req.params.id);
    return success(res, 'Blog post deleted successfully');
  } catch (err) {
    console.error('Delete Blog Error:', err);
    if (err.name === 'CastError') return error(res, 'Invalid blog post ID', 400);
    return error(res, 'Failed to delete blog post');
  }
};

module.exports = { createBlog, getBlogs, getBlogById, updateBlog, deleteBlog };
