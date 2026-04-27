import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import BackgroundLayout from '../layout/BackgroundLayout';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './css/Rent.css';
import {
  createReservation,
  getAllReservations,
} from '../api/reservationApi';

function Rent() {
  const { currentUser } = useSelector((state) => state.auth);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loadingBookedDates, setLoadingBookedDates] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('success');
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessages, setModalMessages] = useState([]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function normalizeDate(date) {
    const normalized = new Date(date);
    normalized.setHours(0, 0, 0, 0);
    return normalized;
  }

  const bookedDates = useMemo(() => {
    const result = [];

    reservations.forEach((reservation) => {
      if (reservation.status === 'rejected') {
        return;
      }

      const start = normalizeDate(reservation.startDate);
      const end = normalizeDate(reservation.endDate);

      let current = new Date(start);

      while (current <= end) {
        result.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }
    });

    return result;
  }, [reservations]);

  function isDateBooked(date) {
    const normalizedInput = normalizeDate(date);

    return bookedDates.some((bookedDate) => {
      return normalizeDate(bookedDate).getTime() === normalizedInput.getTime();
    });
  }

  function doesRangeContainBookedDates(start, end) {
    if (!start || !end) return false;

    let current = new Date(start);
    current.setHours(0, 0, 0, 0);

    const normalizedEnd = normalizeDate(end);

    while (current <= normalizedEnd) {
      if (isDateBooked(current)) {
        return true;
      }

      current.setDate(current.getDate() + 1);
    }

    return false;
  }

  function openModal(type, title, messages) {
    setModalType(type);
    setModalTitle(title);
    setModalMessages(messages);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
  }

  async function loadReservations() {
    try {
      const data = await getAllReservations();
      setReservations(data);
    } catch (error) {
      openModal('error', 'Greška pri učitavanju', [
        error.response?.data?.message ||
          'Nije moguće učitati rezervisane datume.',
      ]);
    } finally {
      setLoadingBookedDates(false);
    }
  }

  useEffect(() => {
    loadReservations();
  }, []);

  async function handleSubmit() {
    if (!startDate || !endDate) {
      openModal('error', 'Rezervacija nije poslata', [
        'Niste izabrali početni i krajnji datum.',
        'Morate izabrati period za koji želite da iznaajmite Sony PlayStation.',
      ]);
      return;
    }

    if (doesRangeContainBookedDates(startDate, endDate)) {
      openModal('error', 'Rezervacija nije moguća', [
        'Izabrani period sadrži dane koji su već rezervisani.',
        'Izaberite drugi period koji ne sadrži zauzete datume.',
      ]);
      return;
    }

    try {
      await createReservation(
        startDate.toISOString(),
        endDate.toISOString(),
        currentUser.id
      );

      await loadReservations();

      setStartDate(null);
      setEndDate(null);

      openModal('success', 'Vaša rezervacija je zabeležena', [
        'Čeka se odobrenje administratora.',
        'Kada adinistrator odobri vašu rezervaciju, bićete obavešteni.',
        'Status rezervacije možete pratiti na stranici - Moje rezervacije.',
      ]);
    } catch (error) {
      openModal('error', 'Rezervacija nije poslata', [
        error.response?.data?.message ||
          'Došlo je do greške prilikom slanja rezervacije.',
      ]);
    }
  }

  return (
    <BackgroundLayout>
      <div className="container py-5">
        <div className="rent-page">
          <div className="rent-page-header">
            <h1 className="rent-page-title">Rezervišite Sony PlayStation</h1>
            <p className="rent-page-subtitle">
              Izaberite željeni period i pošaljite zahtev za rezervaciju. Naš admin će pregledati vaš zahtev i obavestiti vas o statusu rezervacije.
            </p>
          </div>

          <div className="row g-4 mt-2 align-items-start">
            <div className="col-lg-8">
              <div className="calendar-focus-card">
                <div className="calendar-card-header">
                  <h4 className="mb-1">Izaberite period</h4> 
                </div>

                {loadingBookedDates ? (
                  <p className="mt-4 mb-0">Učitavanje kalendara...</p>
                ) : (
                  <div className="calendar-wrapper">
                    <DatePicker
                      selected={startDate}
                      onChange={(dates) => {
                        const [start, end] = dates;
                        setStartDate(start);
                        setEndDate(end);
                      }}
                      startDate={startDate}
                      endDate={endDate}
                      selectsRange
                      inline
                      minDate={today}
                      excludeDates={bookedDates}
                      dayClassName={(date) => {
                        return isDateBooked(date) ? 'booked-day' : '';
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="reservation-summary-card">
                <h4 className="summary-title">Detalji rezervacije</h4>

                <div className="summary-item">
                  <span>Početni datum</span>
                  <strong>
                    {startDate
                      ? startDate.toLocaleDateString('sr-RS')
                      : 'Nije izabran'}
                  </strong>
                </div>

                <div className="summary-item">
                  <span>Krajnji datum</span>
                  <strong>
                    {endDate
                      ? endDate.toLocaleDateString('sr-RS')
                      : 'Nije izabran'}
                  </strong>
                </div>

                <div className="legend-box">
                  <div className="legend-item">
                    <span className="legend-dot legend-red"></span>
                    <span>Već rezervisan dan</span>
                  </div>

                  <div className="legend-item">
                    <span className="legend-dot legend-blue"></span>
                    <span>Vaš izabrani period</span>
                  </div>
                </div>

                <button className="reserve-btn-modern" onClick={handleSubmit}>
                  Pošalji rezervaciju
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <>
          <div className="custom-modal-backdrop" onClick={closeModal}></div>

          <div className="custom-modal-wrapper">
            <div
              className={`custom-modal-card ${
                modalType === 'success'
                  ? 'custom-modal-success'
                  : 'custom-modal-error'
              }`}
            >
              <div
                className={`custom-modal-icon ${
                  modalType === 'success'
                    ? 'custom-modal-icon-success'
                    : 'custom-modal-icon-error'
                }`}
              >
                {modalType === 'success' ? '✓' : '!'}
              </div>

              <h3 className="custom-modal-title">{modalTitle}</h3>

              <div className="custom-modal-body">
                {modalMessages.map((message, index) => (
                  <p key={index} className="custom-modal-text">
                    {message}
                  </p>
                ))}
              </div>

              <button className="custom-modal-button" onClick={closeModal}>
                U redu
              </button>
            </div>
          </div>
        </>
      )}
    </BackgroundLayout>
  );
}

export default Rent;