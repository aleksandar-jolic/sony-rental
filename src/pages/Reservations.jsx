import { useEffect, useState } from 'react';
import {
  approveReservation,
  getAllReservations,
  rejectReservation,
} from '../api/reservationApi';

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  async function loadReservations() {
    try {
      const data = await getAllReservations();
      setReservations(data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          'Došlo je do greške pri učitavanju rezervacija.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReservations();
  }, []);

  async function handleApprove(id) {
    try {
      await approveReservation(id);
      await loadReservations();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          'Došlo je do greške pri odobravanju rezervacije.'
      );
    }
  }

  async function handleReject(id) {
    try {
      await rejectReservation(id);
      await loadReservations();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          'Došlo je do greške pri odbijanju rezervacije.'
      );
    }
  }

  function getStatusBadgeClass(status) {
    if (status === 'approved') return 'bg-success';
    if (status === 'rejected') return 'bg-danger';
    return 'bg-warning text-dark';
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">Sve rezervacije</h1>

      {loading && <p>Učitavanje rezervacija...</p>}

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      {!loading && !errorMessage && reservations.length === 0 && (
        <div className="alert alert-info">Trenutno nema rezervacija.</div>
      )}

      {!loading && !errorMessage && reservations.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Korisnik</th>
                <th>Email</th>
                <th>Početni datum</th>
                <th>Krajnji datum</th>
                <th>Status</th>
                <th>Akcije</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>{reservation.id}</td>
                  <td>{reservation.user?.name || 'Nepoznat korisnik'}</td>
                  <td>{reservation.user?.email || '-'}</td>
                  <td>
                    {new Date(reservation.startDate).toLocaleDateString('sr-RS')}
                  </td>
                  <td>
                    {new Date(reservation.endDate).toLocaleDateString('sr-RS')}
                  </td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(reservation.status)}`}>
                      {reservation.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => handleApprove(reservation.id)}
                        disabled={reservation.status === 'approved'}
                      >
                        Approve
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleReject(reservation.id)}
                        disabled={reservation.status === 'rejected'}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Reservations;