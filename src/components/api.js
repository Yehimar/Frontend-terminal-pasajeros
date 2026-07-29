import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const API_URL = import.meta.env.VITE_API_URL || 'https://backend-terminal-pasajeros.onrender.com/';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    if (config.url.includes('login') || config.url.includes('refresh-token')) {
      return config;
    }
    
    const token = localStorage.getItem('accessToken');
    if (token) {
     
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 < Date.now()) {
          throw new axios.Cancel('Token expired');
        }
      } catch (error) {
        console.error('Token verification failed:', error);
        throw new axios.Cancel('Invalid token');
      }
      
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isCancel(error)) {
      
      return Promise.reject({ message: 'Session expired' });
    }

    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');
        
        const refreshResponse = await axios.post(`${API_URL}api/refresh-token`, {
          refreshToken
        });
        
        if (refreshResponse.data?.body?.accessToken) {
          localStorage.setItem('accessToken', refreshResponse.data.body.accessToken);
          originalRequest.headers.Authorization = `Bearer ${refreshResponse.data.body.accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error('Refresh failed:', refreshError);
        if (refreshError.response?.data?.body?.expired) {
          window.alert('Tu sesión ha expirado. Por favor inicia sesión nuevamente.');
        }
        throw refreshError;
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;