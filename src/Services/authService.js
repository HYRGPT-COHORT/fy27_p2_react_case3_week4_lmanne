import api from './api';

export async function registerUser(user) {
  const response = await api.post('/User/register', user);
  return response.data;
}

export async function loginUser(loginData) {
  const response = await api.post('/User/login', loginData);
  return response.data;
}