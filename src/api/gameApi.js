import api from './axios';

export async function getAllGames() {
  const response = await api.get('/games');
  return response.data;
}