import { useMemo, useState } from 'react';
import BackgroundLayout from '../layout/BackgroundLayout';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './css/Rent.css';

function Rent() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('success'); // success | error
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessages, setModalMessages] = useState([]);

  const bookedDates = useMemo(
    () => [
      new Date(2026, 3, 9),
      new Date(2026, 3, 10),
      new Date(2026, 3, 11),
      new Date(2026, 3, 18),
      new Date(2026, 3, 19),
    ],
    []
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function normalizeDate(date) {
    const normalized = new Date(date);
    normalized.setHours(0, 0, 0, 0);
    return normalized;
  }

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

  function handleSubmit() {
    if (!startDate || !endDate) {
      openModal('error', 'Резервација није послата', [
        'Нисте изабрали почетни и крајњи датум.',
        'Морате изабрати период за који желите да изнајмите Sony PlayStation.',
      ]);
      return;
    }

    if (doesRangeContainBookedDates(startDate, endDate)) {
      openModal('error', 'Резервација није могућа', [
        'Изабрани период садржи дане који су већ резервисани.',
        'Изаберите други период који не садржи заузете датуме.',
      ]);
      return;
    }

    openModal('success', 'Ваша резервација је забележена', [
      'Чека се одобрење администратора.',
      'Када администратор одобри резервацију, то ће значити да је ваша резервација прошла.',
      'Статус резервације можете пратити на страници - Моје резервације.',
    ]);
  }

  return (
    <BackgroundLayout>
      <div className="container py-5">
        <div className="rent-page">
          <div className="rent-page-header">
            <h1 className="rent-page-title">Резервишите Sony PlayStation</h1>
            <p className="rent-page-subtitle">
              Изаберите период за изнајмљивање. Прошли датуми су онемогућени,
              а већ резервисани дани су означени црвеном бојом.
            </p>
          </div>

          <div className="row g-4 mt-2 align-items-start">
            <div className="col-lg-8">
              <div className="calendar-focus-card">
                <div className="calendar-card-header">
                  <h4 className="mb-1">Изаберите период</h4>
                  <p className="mb-0">Календар је главни део резервације</p>
                </div>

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
              </div>
            </div>

            <div className="col-lg-4">
              <div className="reservation-summary-card">
                <h4 className="summary-title">Детаљи резервације</h4>

                <div className="summary-item">
                  <span>Почетни датум</span>
                  <strong>
                    {startDate
                      ? startDate.toLocaleDateString('sr-RS')
                      : 'Није изабран'}
                  </strong>
                </div>

                <div className="summary-item">
                  <span>Крајњи датум</span>
                  <strong>
                    {endDate
                      ? endDate.toLocaleDateString('sr-RS')
                      : 'Није изабран'}
                  </strong>
                </div>

                <div className="legend-box">
                  <div className="legend-item">
                    <span className="legend-dot legend-red"></span>
                    <span>Већ резервисан дан</span>
                  </div>

                  <div className="legend-item">
                    <span className="legend-dot legend-blue"></span>
                    <span>Ваш изабрани период</span>
                  </div>
                </div>

                <button className="reserve-btn-modern" onClick={handleSubmit}>
                  Пошаљи резервацију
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
                У реду
              </button>
            </div>
          </div>
        </>
      )}
    </BackgroundLayout>
  );
}

export default Rent;