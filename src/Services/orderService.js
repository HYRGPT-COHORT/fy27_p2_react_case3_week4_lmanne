import api from './api';

export async function placeOrder(order) {
  const response = await api.post('/Orders/checkout', order);
  return response.data;
}

export async function getOrders(userId) {
  const response = await api.get(`/Orders/history/${userId}`);
  return response.data;
}
    