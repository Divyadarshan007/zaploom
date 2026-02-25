import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';

// Backend mounts routes at /api, so base URL must end with /api (e.g. http://localhost:4400/api)
const rawUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
const API_URL = rawUrl.replace(/\/?$/, '') + (rawUrl.endsWith('/api') ? '' : '/api');

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = Cookies.get('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// API Methods
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/admin/auth/login', { email, password });
    return response.data;
  },
  logout: async () => {
    const response = await apiClient.post('/admin/auth/logout');
    return response.data;
  },
  getProfile: async () => {
    const response = await apiClient.get('/admin/auth/profile');
    return response.data;
  },
};

export const blogAPI = {
  getAll: async (params?: { page?: number; limit?: number; search?: string }) => {
    const response = await apiClient.get('/admin/blog', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/admin/blog/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/admin/blog', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/blog/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/admin/blog/${id}`);
    return response.data;
  },
};

export const serviceAPI = {
  getAll: async (params?: { page?: number; limit?: number; search?: string }) => {
    const response = await apiClient.get('/admin/service', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/admin/service/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/admin/service', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/service/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/admin/service/${id}`);
    return response.data;
  },
};

export const testimonialAPI = {
  getAll: async (params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get('/admin/testimonial', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/admin/testimonial/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/admin/testimonial', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/testimonial/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/admin/testimonial/${id}`);
    return response.data;
  },
};

export const portfolioAPI = {
  getAll: async (params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get('/admin/portfolio', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/admin/portfolio/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/admin/portfolio', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/portfolio/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/admin/portfolio/${id}`);
    return response.data;
  },
};

export const teamAPI = {
  getAll: async (params?: { page?: number; limit?: number; search?: string }) => {
    const response = await apiClient.get('/admin/team', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/admin/team/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/admin/team', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/team/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/admin/team/${id}`);
    return response.data;
  },
};

export const settingsAPI = {
  get: async () => {
    const response = await apiClient.get('/admin/settings');
    return response.data;
  },
  update: async (data: any) => {
    const response = await apiClient.put('/admin/settings', data);
    return response.data;
  },
};

export const pageAPI = {
  getAll: async (params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get('/admin/page', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get(`/admin/page/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await apiClient.post('/admin/page', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await apiClient.put(`/admin/page/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/admin/page/${id}`);
    return response.data;
  },
};

export const aboutAPI = {
  get: async () => {
    const response = await apiClient.get('/admin/about');
    return response.data;
  },
  update: async (data: any) => {
    const response = await apiClient.put('/admin/about', data);
    return response.data;
  },
};

export const contactAPI = {
  getAll: async (params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get('/admin/contact', { params });
    return response.data;
  },
  delete: async (id: string) => {
    const response = await apiClient.delete(`/admin/contact/${id}`);
    return response.data;
  },
};

export const uploadAPI = {
  upload: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/common/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    const responseData = response.data;
    const imagePath = getImagePathFromResponse(responseData);
    return {
      ...responseData,
      path: imagePath,
      url: imagePath,
    };
  },
};

const extractPathFromUrl = (url: string): string => {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname;
  } catch {
    if (url.startsWith('/')) {
      return url;
    }
    return url;
  }
};

const getImagePathFromResponse = (response: any): string | null => {
  if (response?.message?.url) {
    return extractPathFromUrl(response.message.url);
  }
  if (response?.message?.filename) {
    const filename = response.message.filename.replace(/^\//, '');
    return `/uploads/images/${filename}`;
  }
  if (response?.url) {
    if (response.url.startsWith('http://') || response.url.startsWith('https://')) {
      return extractPathFromUrl(response.url);
    }
    return response.url;
  }
  if (response?.data?.url) {
    if (response.data.url.startsWith('http://') || response.data.url.startsWith('https://')) {
      return extractPathFromUrl(response.data.url);
    }
    return response.data.url;
  }
  if (typeof response === 'string') {
    if (response.startsWith('http://') || response.startsWith('https://')) {
      return extractPathFromUrl(response);
    }
    return response;
  }
  return null;
};

export const handleImageUpload = async (
  file: File | null | undefined,
  onSuccess?: (path: string) => void,
  onError?: (error: any) => void
): Promise<string | null> => {
  if (!file) return null;
  try {
    const response = await uploadAPI.upload(file);
    const imagePath = response.path || response.url || response.message?.url || null;
    if (!imagePath) {
      const errorMsg = 'Failed to get image path from response';
      if (onError) onError(new Error(errorMsg));
      return null;
    }
    let pathToStore = imagePath;
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      try {
        const urlObj = new URL(imagePath);
        pathToStore = urlObj.pathname;
      } catch {
        pathToStore = imagePath;
      }
    }
    if (onSuccess) onSuccess(pathToStore);
    return pathToStore;
  } catch (error) {
    console.error('Image upload failed:', error);
    if (onError) onError(error);
    return null;
  }
};

export const getImageUrl = (pathOrUrl: string | null | undefined): string | null => {
  if (!pathOrUrl) return null;

  // If it's already a full URL, return it
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }

  // Ensure path starts with a slash
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;

  // Get base URL for images (backend URL)
  const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || 'http://localhost:3000';
  const baseUrl = imageBaseUrl.replace(/\/$/, '');

  return `${baseUrl}${path}`;
};

export default apiClient;
