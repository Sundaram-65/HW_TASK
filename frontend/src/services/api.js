// services/api.js - All API calls centralized here
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

// Create axios instance with base URL
const api = axios.create({ baseURL: BASE_URL });

// Automatically attach JWT token to every request if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Auth APIs ----
export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);

// ---- Teacher API (creates both auth_user + teacher row) ----
export const createTeacher = (data) => api.post('/teachers/create', data);

// ---- Protected APIs ----
export const getMyUser = () => api.get('/users/me');
export const getMyTeacher = () => api.get('/teachers/me');

export default api;
