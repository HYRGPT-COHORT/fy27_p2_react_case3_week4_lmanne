import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export function getErrorMessage(error) {
  const data = error.response?.data;

  if (data?.message) return data.message;
  if (typeof data === 'string') return data;

  if (data?.errors) {
    return Object.values(data.errors).flat().join(' ');
  }

  return 'Unable to complete the request.';
}

export default api;