import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const client = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const auth = {
  register: (data) => client.post('/auth/register', data),
  login: (data) => client.post('/auth/login', data),
  me: () => client.get('/auth/me'),
  updateApiKey: (key) => client.put('/auth/api_key', { claude_api_key: key }),
};

export const campaigns = {
  list: () => client.get('/campaigns'),
  get: (id) => client.get(`/campaigns/${id}`),
  create: (data) => client.post('/campaigns', data),
  update: (id, data) => client.put(`/campaigns/${id}`, data),
  delete: (id) => client.delete(`/campaigns/${id}`),
};

export const prospects = {
  list: () => client.get('/prospects'),
  get: (id) => client.get(`/prospects/${id}`),
  create: (data) => client.post('/prospects', data),
  update: (id, data) => client.put(`/prospects/${id}`, data),
  delete: (id) => client.delete(`/prospects/${id}`),
  scrape: (id) => client.post(`/prospects/${id}/scrape`),
  bulkImport: (data) => client.post('/prospects/bulk_import', { prospects: data }),
};

export const emails = {
  list: (prospectId) => client.get(`/prospects/${prospectId}/emails`),
  generate: (prospectId, campaignId) => client.post(`/prospects/${prospectId}/emails/generate`, { campaign_id: campaignId }),
  update: (prospectId, id, data) => client.put(`/prospects/${prospectId}/emails/${id}`, data),
};

export default client;
