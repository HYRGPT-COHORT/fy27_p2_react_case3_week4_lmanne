import api from './api';

export async function getAllProducts() {
  const response = await api.get('/Products');
  return response.data;
}

export async function getProductById(id) {
  const response = await api.get(`/Products/${id}`);
  return response.data;
}

export async function searchProducts(text) {
  const response = await api.get('/Products/search', {
    params: { text }
  });
  return response.data;
}