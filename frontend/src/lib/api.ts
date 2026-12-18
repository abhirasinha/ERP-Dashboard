import axios from 'axios';

const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const apiRoot = (configuredApiUrl || 'http://localhost:5000').replace(/\/+$/, '');

export const api = axios.create({
  baseURL: apiRoot.endsWith('/api') ? apiRoot : `${apiRoot}/api`,
  withCredentials: true,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (!path.startsWith('/login') && !path.startsWith('/register') && !path.startsWith('/admin/login')) {
        // Allow public pages
      }
    }
    return Promise.reject(err);
  }
);