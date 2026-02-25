/**
 * Service Controller
 * Handles service CRUD operations
 */

const Service = require('../../../models/Service.model');
const { success, error } = require('../../../utils/response');
const {
    getPaginationParams,
    formatPaginationResponse,
    generateSlug,
    generateUniqueSlug,
} = require('../../../utils/helpers');

/**
 * Create a new service
 */
const createService = async (req, res) => {
    try {
        const { title, slug: bodySlug, description, shortDescription, image, images, category, icon, serviceType, requiredDocuments, priceRange, duration, trending, featured, popular, status, showOnHomePage, order, link, seo } =
            req.body;

        // Use provided slug if non-empty, otherwise generate from title
        const slugToUse = (typeof bodySlug === 'string' && bodySlug.trim()) ? bodySlug.trim().toLowerCase() : null;
        const baseSlug = slugToUse || generateSlug(title);
        const slug = await generateUniqueSlug(baseSlug, async (s) => {
            const exists = await Service.findOne({ slug: s });
            return !!exists;
        });

        // Create service
        const service = new Service({
            title,
            slug,
            description,
            shortDescription: shortDescription || '',
            image: image || { url: '', alt: '' },
            images: images || [],
            category: category || 'other',
            icon: icon || '',
            serviceType: serviceType || '',
            requiredDocuments: Array.isArray(requiredDocuments) ? requiredDocuments : [],
            priceRange: priceRange || {},
            duration: duration || '',
            trending: trending || false,
            featured: featured || false,
            popular: popular || false,
            status: status || 'draft',
            showOnHomePage: showOnHomePage === true,
            order: order || 0,
            link: link || '',
            seo: seo || {},
        });

        if (showOnHomePage === true) {
            const count = await Service.countDocuments({ showOnHomePage: true });
            if (count >= 3) {
                return error(res, 'Only 3 services can be shown on the home page. Uncheck "Show on home page" for one service first.', 400);
            }
        }
        await service.save();

        return success(res, 'Service created successfully', { service }, 201);
    } catch (err) {
        console.error('Create Service Error:', err);
        if (err.code === 11000) {
            return error(res, 'Service with this slug already exists', 400);
        }
        return error(res, 'Failed to create service');
    }
};

/**
 * Get all services with pagination
 */
const getServices = async (req, res) => {
    try {
        const { page, limit, skip } = getPaginationParams(req.query);
        const { status, search, category, featured, popular } = req.query;

        // Build query
        const query = {};
        if (status) {
            query.status = status;
        }
        if (category) {
            query.category = category;
        }
        if (featured === 'true') {
            query.featured = true;
        }
        if (popular === 'true') {
            query.popular = true;
        }
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

        // Get services with pagination
        const [services, total] = await Promise.all([
            Service.find(query)
                .sort({ order: 1, createdAt: -1 })
                .skip(skip)
                .limit(limit),
            Service.countDocuments(query),
        ]);

        const paginatedData = formatPaginationResponse(services, page, limit, total);

        return success(res, 'Services retrieved successfully', { services: paginatedData.data, ...paginatedData.pagination });
    } catch (err) {
        console.error('Get Services Error:', err);
        return error(res, 'Failed to retrieve services');
    }
};

/**
 * Get a single service by ID
 */
const getServiceById = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return error(res, 'Service not found', 404);
        }

        return success(res, 'Service retrieved successfully', { service });
    } catch (err) {
        console.error('Get Service Error:', err);
        if (err.name === 'CastError') {
            return error(res, 'Invalid service ID', 400);
        }
        return error(res, 'Failed to retrieve service');
    }
};

/**
 * Update a service
 */
const updateService = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return error(res, 'Service not found', 404);
        }

        // Update fields
        const { title, slug: bodySlug, description, shortDescription, image, images, category, icon, serviceType, requiredDocuments, priceRange, duration, trending, featured, popular, status, showOnHomePage, order, link, seo } =
            req.body;

        if (title && title !== service.title) {
            const baseSlug = generateSlug(title);
            service.slug = await generateUniqueSlug(baseSlug, async (s) => {
                const exists = await Service.findOne({ slug: s, _id: { $ne: service._id } });
                return !!exists;
            });
            service.title = title;
        }
        if (bodySlug !== undefined && bodySlug !== service.slug) {
            const slugToUse = (typeof bodySlug === 'string' && bodySlug.trim()) ? bodySlug.trim().toLowerCase() : null;
            if (slugToUse) {
                service.slug = await generateUniqueSlug(slugToUse, async (s) => {
                    const exists = await Service.findOne({ slug: s, _id: { $ne: service._id } });
                    return !!exists;
                });
            }
        }

        if (description !== undefined) service.description = description;
        if (shortDescription !== undefined) service.shortDescription = shortDescription;
        if (image !== undefined) service.image = image;
        if (images !== undefined) service.images = images;
        if (category !== undefined) service.category = category;
        if (icon !== undefined) service.icon = icon;
        if (serviceType !== undefined) service.serviceType = serviceType;
        if (requiredDocuments !== undefined) service.requiredDocuments = Array.isArray(requiredDocuments) ? requiredDocuments : service.requiredDocuments;
        if (priceRange !== undefined) service.priceRange = priceRange;
        if (duration !== undefined) service.duration = duration;
        if (trending !== undefined) service.trending = trending;
        if (featured !== undefined) service.featured = featured;
        if (popular !== undefined) service.popular = popular;
        if (status !== undefined) service.status = status;
        if (showOnHomePage !== undefined) service.showOnHomePage = showOnHomePage === true;
        if (order !== undefined) service.order = order;
        if (link !== undefined) service.link = link;
        if (seo !== undefined) service.seo = { ...service.seo, ...seo };

        if (service.showOnHomePage === true) {
            const count = await Service.countDocuments({ showOnHomePage: true, _id: { $ne: service._id } });
            if (count >= 3) {
                return error(res, 'Only 3 services can be shown on the home page. Uncheck "Show on home page" for one service first.', 400);
            }
        }
        await service.save();

        return success(res, 'Service updated successfully', { service });
    } catch (err) {
        console.error('Update Service Error:', err);
        if (err.name === 'CastError') {
            return error(res, 'Invalid service ID', 400);
        }
        if (err.code === 11000) {
            return error(res, 'Service with this slug already exists', 400);
        }
        return error(res, 'Failed to update service');
    }
};

/**
 * Delete a service
 */
const deleteService = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return error(res, 'Service not found', 404);
        }

        await Service.findByIdAndDelete(req.params.id);

        return success(res, 'Service deleted successfully');
    } catch (err) {
        console.error('Delete Service Error:', err);
        if (err.name === 'CastError') {
            return error(res, 'Invalid service ID', 400);
        }
        return error(res, 'Failed to delete service');
    }
};

module.exports = {
    createService,
    getServices,
    getServiceById,
    updateService,
    deleteService,
};
