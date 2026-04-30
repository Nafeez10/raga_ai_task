import axios from 'axios';
import { toast } from 'sonner';
import { StorageKeys } from '@/enum/StorageKeys';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
  timeout: 10000,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem(StorageKeys.TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      toast.error('Network error. Check your connection.');
      return Promise.reject(error);
    }

    const { status, config } = error.response;

    if (status === 401 && !config.url?.includes('/auth/login')) {
      localStorage.removeItem(StorageKeys.TOKEN);
      setTimeout(() => {
        window.location.href = '/login';
      }, 1000);
    } else if (config.method !== 'get') {
      const message = error.response.data?.message ?? 'Something went wrong';
      toast.error(message);
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
