import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Categories API
export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
  getByType: (type) => api.get(`/categories/type/${type}`),
  create: (category) => api.post('/categories', category),
  update: (id, category) => api.put(`/categories/${id}`, category),
  delete: (id) => api.delete(`/categories/${id}`),
};

// Transactions API
export const transactionAPI = {
  getAll: () => api.get('/transactions'),
  getById: (id) => api.get(`/transactions/${id}`),
  getByType: (type) => api.get(`/transactions/type/${type}`),
  getByDateRange: (startDate, endDate) => 
    api.get('/transactions/date-range', {
      params: { startDate, endDate }
    }),
  create: (transaction) => api.post('/transactions', transaction),
  update: (id, transaction) => api.put(`/transactions/${id}`, transaction),
  delete: (id) => api.delete(`/transactions/${id}`),
};

// Reports API
export const reportAPI = {
  getOverall: () => api.get('/reports/overall'),
  getByDateRange: (startDate, endDate) => 
    api.get('/reports/date-range', {
      params: { startDate, endDate }
    }),
};

export default api;
