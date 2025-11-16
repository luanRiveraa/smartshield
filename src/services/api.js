// API Service - Axios configuration for backend communication
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout')
};

// SmartZone endpoints
export const smartZoneAPI = {
  getRules: (userId) => api.get(`/smartzone/rules/${userId}`),
  saveRules: (rules) => api.post('/smartzone/rules', rules),
  updateRules: (ruleId, rules) => api.put(`/smartzone/rules/${ruleId}`, rules),
  deleteRule: (ruleId) => api.delete(`/smartzone/rules/${ruleId}`)
};

// SmartGuardian endpoints
export const smartGuardianAPI = {
  verify: (data) => api.post('/smartguardian/verify', data),
  activateCoercionPin: (pin) => api.post('/smartguardian/coercion-pin', { pin }),
  lockDown: (cardId) => api.post('/smartguardian/lockdown', { cardId }),
  sendVerificationEmail: (email) => api.post('/smartguardian/verify-email', { email })
};

// Transaction endpoints
export const transactionAPI = {
  simulate: (transactionData) => api.post('/transactions/simulate', transactionData),
  getHistory: (userId) => api.get(`/transactions/history/${userId}`),
  getAnalytics: (userId) => api.get(`/transactions/analytics/${userId}`)
};

// Cards endpoints
export const cardsAPI = {
  getCards: (userId) => api.get(`/cards/${userId}`),
  addCard: (cardData) => api.post('/cards', cardData),
  updateCard: (cardId, cardData) => api.put(`/cards/${cardId}`, cardData),
  deleteCard: (cardId) => api.delete(`/cards/${cardId}`)
};

export default api;
