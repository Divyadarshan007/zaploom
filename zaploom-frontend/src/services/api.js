/**
 * API Service - connects frontend to backend public endpoints
 * Base URL defaults to http://localhost:3000/api/common/public
 */
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: `${API_BASE}/common/public`,
    timeout: 10000,
});

export const getImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    if (path.startsWith('/assets/')) return path;
    if (path.startsWith('assets/')) return '/' + path;

    // For uploaded images, construct full backend URL
    // Derive the backend root from API_BASE (e.g. 'http://localhost:3000/api' → 'http://localhost:3000')
    let backendRoot;
    try {
        backendRoot = new URL(API_BASE).origin;
    } catch {
        backendRoot = API_BASE.replace(/\/api\/?$/, '');
    }
    const cleanPath = path.startsWith('/') ? path : '/' + path;
    return `${backendRoot}${cleanPath}`;
};

export const servicesAPI = {
    getAll: () => api.get('/services').then((r) => r.data),
};

export const portfolioAPI = {
    getAll: () => api.get('/portfolios').then((r) => r.data),
    getById: (id) => api.get(`/portfolios/${id}`).then((r) => r.data),
};

export const aboutAPI = {
    get: () => api.get('/about').then((r) => r.data),
};

export const teamAPI = {
    getAll: () => api.get('/team').then((r) => r.data),
};

export const blogsAPI = {
    getAll: (params) => api.get('/blogs', { params }).then((r) => r.data),
    getBySlug: (slug) => api.get(`/blogs/${slug}`).then((r) => r.data),
};

export const testimonialsAPI = {
    getAll: () => api.get('/testimonials').then((r) => r.data),
};

export const contactAPI = {
    submit: (data) => api.post('/contact', data).then((r) => r.data),
};

export const settingsAPI = {
    get: () => api.get('/settings').then((r) => r.data),
};

export default api;
