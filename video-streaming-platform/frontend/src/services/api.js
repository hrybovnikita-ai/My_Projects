import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  me: () => api.get('/auth/me'),
};

export const videoApi = {
  getAll: (page = 1) => api.get(`/videos?page=${page}`),
  getById: (id) => api.get(`/videos/${id}`),
  upload: (formData) =>
    api.post('/videos/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id) => api.delete(`/videos/${id}`),
};

export const commentApi = {
  getByVideoId: (videoId) => api.get(`/comments/video/${videoId}`),
  create: (videoId, text) => api.post('/comments', { videoId, text }),
  delete: (id) => api.delete(`/comments/${id}`),
};

export default api;
