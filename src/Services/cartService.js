import api from './api';

export async function getCart(userId) {
  const response = await api.get(`/Cart/${userId}`);
  return response.data;
}

export async function addCartItem(item) {
  const response = await api.post('/Cart/add', item);
  return response.data;
}

export async function updateCartItem(id, quantity) {
  const response = await api.put(`/Cart/${id}`, null, {
    params: { quantity }
  });
  return response.data;
}

export async function removeCartItem(id) {
  const response = await api.delete(`/Cart/${id}`);
  return response.data;
}

export async function emptyCart(userId) {
  const response = await api.delete(`/Cart/empty/${userId}`);
  return response.data;
}