import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5046/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('usb_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 👇 SIN REDIRECCIONES, SOLO LOGS
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("Error en API:", error.response?.status);
    return Promise.reject(error);
  }
);

export default api;