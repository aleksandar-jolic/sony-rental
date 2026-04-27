import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getReservationsByUserId } from '../api/reservationApi';

function MyReservations() {
  const { currentUser } = useSelector((state) => state.auth);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function loadMyReservations() {
      try {
        const data = await getReservationsByUserId(currentUser.id);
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

    if (currentUser?.id) {
      loadMyReservations();
    }
  }, [currentUser]);

  function getStatusBadgeClass(status) {
    if (status === 'approved') return 'bg-success';
    if (status === 'rejected') return 'bg-danger';
    return 'bg-warning text-dark';
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">Moje rezervacije</h1>

      {loading && <p>Učitavanje rezervacija...</p>}

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      {!loading && !errorMessage && reservations.length === 0 && (
        <div className="alert alert-info">
          Trenutno nemate nijednu rezervaciju.
        </div>
      )}

      {!loading && !errorMessage && reservations.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Početni datum</th>
                <th>Krajnji datum</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>{reservation.id}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyReservations;