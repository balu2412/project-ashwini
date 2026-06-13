import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 60000, // 60s for AI calls
});

// Request interceptor
API.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor - normalize errors
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      'An unexpected error occurred.';
    return Promise.reject(new Error(message));
  }
);

// ─── Report API ──────────────────────────────────────────────────────────────
export const analyzeReport = (formData) =>
  API.post('/report/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// ─── Prescription API ─────────────────────────────────────────────────────────
export const analyzePrescription = (formData) =>
  API.post('/prescription/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// ─── Chat API ─────────────────────────────────────────────────────────────────
export const sendChatMessage = (message, sessionId, history) =>
  API.post('/chat', { message, sessionId, history });

export const getChatSession = (sessionId) =>
  API.get(`/chat/${sessionId}`);

// ─── History API ─────────────────────────────────────────────────────────────
export const getHistory = (params = {}) =>
  API.get('/history', { params });

export const getAnalysisById = (id) =>
  API.get(`/history/${id}`);

export const deleteAnalysis = (id) =>
  API.delete(`/history/${id}`);

export const clearAllHistory = () =>
  API.delete('/history/all/clear');

export default API;
