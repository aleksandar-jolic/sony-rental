import api from './axios';

export async function getAllReservations() {
  const response = await api.get('/reservations');
  return response.data;
}

export async function getReservationsByUserId(userId) {
  const response = await api.get(`/reservations/user/${userId}`);
  return response.data;
}

export async function createReservation(startDate, endDate, userId) {
  const response = await api.post('/reservations', {
    startDate,
    endDate,
    userId,
  });

  return response.data;
}

export async function approveReservation(id) {
  const response = await api.patch(`/reservations/${id}/approve`);
  return response.data;
}

export async function rejectReservation(id) {
  const response = await api.patch(`/reservations/${id}/reject`);
  return response.data;
}