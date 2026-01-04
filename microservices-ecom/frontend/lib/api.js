// API Gateway base URL
const API_GATEWAY = process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:3000';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_GATEWAY}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Product API
export const productAPI = {
  getAll: () => apiCall('/api/products'),
  getById: (id) => apiCall(`/api/products/${id}`),
  create: (productData) => apiCall('/api/products', {
    method: 'POST',
    body: JSON.stringify(productData),
  }),
  update: (id, productData) => apiCall(`/api/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productData),
  }),
  delete: (id) => apiCall(`/api/products/${id}`, {
    method: 'DELETE',
  }),
};

// Cart API
export const cartAPI = {
  get: (userId) => apiCall(`/api/cart/${userId}`),
  add: (userId, productId, quantity = 1) => apiCall(`/api/cart/${userId}/add`, {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  }),
  update: (userId, productId, quantity) => apiCall(`/api/cart/${userId}/item/${productId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  }),
  remove: (userId, productId) => apiCall(`/api/cart/${userId}/item/${productId}`, {
    method: 'DELETE',
  }),
  clear: (userId) => apiCall(`/api/cart/${userId}/clear`, {
    method: 'DELETE',
  }),
  getCount: (userId) => apiCall(`/api/cart/${userId}/count`),
};

// Order API
export const orderAPI = {
  create: (orderData) => apiCall('/api/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),
  getByUser: (userId) => apiCall(`/api/orders?userId=${userId}`),
  getAll: () => apiCall('/api/orders'),
  updateStatus: (id, status) => apiCall(`/api/orders/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  }),
};

// Auth API
export const authAPI = {
  register: (userData) => apiCall('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  login: (email, password) => apiCall('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
  verify: () => apiCall('/api/auth/verify'),
};

// Admin API
export const adminAPI = {
  login: (username, password) => apiCall('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  }),
  getOrders: () => apiCall('/api/admin/orders'),
  getStats: () => apiCall('/api/admin/dashboard/stats'),
};

// Seller API
export const sellerAPI = {
  login: (username, password) => apiCall('/api/seller/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  }),
  getOrders: () => apiCall('/api/seller/orders'),
  getProducts: () => apiCall('/api/seller/products'),
};

