import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Normalise errors; auto-logout on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
      return Promise.reject(err);
    }

    // Attach a human-readable message to the error object
    err.userMessage =
      err.response?.data?.error ||
      err.response?.data?.errors?.[0] ||
      (err.code === 'ECONNABORTED' ? 'Request timed out. Please try again.' : 'Network error. Check your connection.');

    return Promise.reject(err);
  }
);

export default api;
