// Simple API helper for making requests to the backend
const API_BASE = "/api";

export const api = {
  // GET request
  async get(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  },

  // POST request
  async post(endpoint, data) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  },

  // PUT request
  async put(endpoint, data) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  },

  // DELETE request
  async delete(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.status === 204 ? null : response.json();
  },
};

// Example usage:
// import { api } from './lib/api';
// const examples = await api.get('/examples');
// const newExample = await api.post('/examples', { name: 'Test' });
