import api from './axios';

export async function getAllGames() {
  const response = await api.get('/games');
  return response.data;
}

export async function createGame(name) {
  const response = await api.post('/games', { name });
  return response.data;
}

export async function deleteGame(id) {
  const response = await api.delete(`/games/${id}`);
  return response.data;
}