import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/contacts';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all contacts
export const getContacts = async () => {
  const response = await api.get('/');
  return response.data;
};

// Get single contact by ID
export const getContact = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

// Create new contact
export const createContact = async (contactData) => {
  const response = await api.post('/', contactData);
  return response.data;
};

// Update contact
export const updateContact = async (id, contactData) => {
  const response = await api.put(`/${id}`, contactData);
  return response.data;
};

// Delete contact
export const deleteContact = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export default api;
