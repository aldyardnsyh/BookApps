import axios from 'axios';
import type { Book, BookStatus } from '../types/book';

const rawBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:5001';
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '').replace(/\/api$/, '');
const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT || '10000', 10);
const IS_DEBUG = import.meta.env.VITE_ENABLE_DEBUG === 'true';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
  timeout: API_TIMEOUT,
});

api.interceptors.request.use(
  (config) => {
    if (IS_DEBUG) {
      console.log('Making request to:', `${config.baseURL ?? ''}${config.url ?? ''}`);
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    if (IS_DEBUG) {
      console.log('Response received:', response.status, response.statusText);
    }
    return response;
  },
  (error) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }
    if (error.response) {
      console.error('Response error:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
        headers: error.response.headers,
      });
    } else if (error.request) {
      console.error('Request error - no response received:', error.request);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export const getBooks = async (signal?: AbortSignal): Promise<Book[]> => {
  const response = await api.get<Book[]>('/api/books', { signal });
  return response.data;
};

export const getBookById = async (
  bookId: number | string,
  signal?: AbortSignal
): Promise<Book> => {
  const response = await api.get<Book>(`/api/books/${bookId}`, { signal });
  return response.data;
};

export const updateBookStatus = async (
  bookId: number,
  status: BookStatus
): Promise<Book> => {
  const response = await api.put<Book>(`/api/books/${bookId}`, { status });
  return response.data;
};

export default api;
