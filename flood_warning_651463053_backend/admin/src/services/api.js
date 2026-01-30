import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// API Helper functions
export const authApi = {
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

export const devicesApi = {
  getAll: (params) => api.get('/devices', { params }),
  getById: (id) => api.get(`/devices/${id}`),
  getReadings: (id, hours = 24) => api.get(`/devices/${id}/readings`, { params: { hours } }),
  create: (data) => api.post('/devices', data),
  update: (id, data) => api.put(`/devices/${id}`, data),
  delete: (id) => api.delete(`/devices/${id}`),
  addReading: (id, data) => api.post(`/devices/${id}/readings`, data),
};

export const alertsApi = {
  getAll: (params) => api.get('/alerts', { params }),
  getUnread: () => api.get('/alerts/unread'),
  getStats: () => api.get('/alerts/stats'),
  getById: (id) => api.get(`/alerts/${id}`),
  create: (data) => api.post('/alerts', data),
  update: (id, data) => api.put(`/alerts/${id}`, data),
  markRead: (id) => api.put(`/alerts/${id}/read`),
  markAllRead: () => api.put('/alerts/read-all'),
  delete: (id) => api.delete(`/alerts/${id}`),
};

export const newsApi = {
  getAll: (params) => api.get('/news', { params }),
  getById: (id) => api.get(`/news/${id}`),
  create: (data) => api.post('/news', data),
  update: (id, data) => api.put(`/news/${id}`, data),
  delete: (id) => api.delete(`/news/${id}`),
  togglePin: (id) => api.put(`/news/${id}/pin`),
  togglePublish: (id) => api.put(`/news/${id}/publish`),
};

export const usersApi = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  getRoles: () => api.get('/users/meta/roles'),
};

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
  getChartData: (hours = 24) => api.get('/dashboard/chart-data', { params: { hours } }),
  getActivity: (limit = 10) => api.get('/dashboard/activity', { params: { limit } }),
  getDeviceOverview: () => api.get('/dashboard/device-overview'),
};

export const forecastApi = {
  getCurrent: () => api.get('/forecast'),
  getHistory: (days = 7) => api.get('/forecast/history', { params: { days } }),
};

export const cctvApi = {
  // Read
  getAll: () => api.get('/cctv'),
  getById: (id) => api.get(`/cctv/${id}`),
  getAnalysis: (id) => api.get(`/cctv/${id}/analysis`),
  getStats: () => api.get('/cctv/stats/summary'),
  // Create
  create: (data) => api.post('/cctv', data),
  // Update
  update: (id, data) => api.put(`/cctv/${id}`, data),
  updateAnalysis: (id, data) => api.put(`/cctv/${id}/analysis`, data),
  // Delete
  delete: (id) => api.delete(`/cctv/${id}`),
};

export const aiApi = {
  // Read
  getFlowPredictions: () => api.get('/ai/flow-predictions'),
  getFloodPredictions: (risk) => api.get('/ai/flood-predictions', { params: { risk } }),
  getFloodPredictionByDevice: (deviceId) => api.get(`/ai/flood-predictions/${deviceId}`),
  getRiskZones: () => api.get('/ai/risk-zones'),
  getSummary: () => api.get('/ai/summary'),
  // Create
  createFlowPrediction: (data) => api.post('/ai/flow-predictions', data),
  createFloodPrediction: (data) => api.post('/ai/flood-predictions', data),
  triggerPrediction: () => api.post('/ai/predict'),
  // Update
  updateFlowPrediction: (id, data) => api.put(`/ai/flow-predictions/${id}`, data),
  updateFloodPrediction: (deviceId, data) => api.put(`/ai/flood-predictions/${deviceId}`, data),
  // Delete
  deleteFlowPrediction: (id) => api.delete(`/ai/flow-predictions/${id}`),
  deleteFloodPrediction: (deviceId) => api.delete(`/ai/flood-predictions/${deviceId}`),
};

export const mapApi = {
  // Read
  getAll: () => api.get('/map'),
  getMarkers: () => api.get('/map/markers'),
  getMarkerById: (id) => api.get(`/map/markers/${id}`),
  getFlowPath: () => api.get('/map/flow-path'),
  getRiskZones: () => api.get('/map/risk-zones'),
  getLegend: () => api.get('/map/legend'),
  getStats: () => api.get('/map/stats'),
  getSummary: () => api.get('/map/summary'),
  // Create
  createMarker: (data) => api.post('/map/markers', data),
  createRiskZone: (data) => api.post('/map/risk-zones', data),
  // Update
  updateMarker: (id, data) => api.put(`/map/markers/${id}`, data),
  updateRiskZone: (id, data) => api.put(`/map/risk-zones/${id}`, data),
  // Delete
  deleteMarker: (id) => api.delete(`/map/markers/${id}`),
  deleteRiskZone: (id) => api.delete(`/map/risk-zones/${id}`),
};

