const { readDb, writeDb, getNextId } = require('../services/dbService');

function normalizeDate(dateValue) {
  const date = new Date(dateValue);
  date.setHours(0, 0, 0, 0);
  return date;
}

function rangesOverlap(start1, end1, start2, end2) {
  return start1 <= end2 && start2 <= end1;
}

function getAllReservations(req, res) {
  try {
    const db = readDb();
    return res.status(200).json(db.reservations);
  } catch (error) {
    return res.status(500).json({
      message: 'Грешка при читању резервација.',
      error: error.message
    });
  }
}

function getReservationsByUserId(req, res) {
  try {
    const userId = Number(req.params.userId);
    const db = readDb();

    const userReservations = db.reservations.filter(
      reservation => reservation.userId === userId
    );

    return res.status(200).json(userReservations);
  } catch (error) {
    return res.status(500).json({
      message: 'Грешка при читању корисничких резервација.',
      error: error.message
    });
  }
}

function createReservation(req, res) {
  try {
    const { startDate, endDate, userId } = req.body;

    if (!startDate || !endDate || !userId) {
      return res.status(400).json({
        message: 'startDate, endDate и userId су обавезни.'
      });
    }

    const db = readDb();

    const start = normalizeDate(startDate);
    const end = normalizeDate(endDate);

    if (end < start) {
      return res.status(400).json({
        message: 'Крајњи датум не може бити пре почетног.'
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      return res.status(400).json({
        message: 'Није могуће резервисати прошле датуме.'
      });
    }

    const conflictingReservation = db.reservations.find(reservation => {
      if (reservation.status === 'rejected') {
        return false;
      }

      const existingStart = normalizeDate(reservation.startDate);
      const existingEnd = normalizeDate(reservation.endDate);

      return rangesOverlap(start, end, existingStart, existingEnd);
    });

    if (conflictingReservation) {
      return res.status(409).json({
        message: 'Изабрани период садржи већ резервисане датуме.'
      });
    }

    const newReservation = {
      id: getNextId(db.reservations),
      startDate,
      endDate,
      userId: Number(userId),
      status: 'pending'
    };

    db.reservations.push(newReservation);
    writeDb(db);

    return res.status(201).json({
      message: 'Резервација је успешно креирана.',
      reservation: newReservation
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Грешка при креирању резервације.',
      error: error.message
    });
  }
}

function approveReservation(req, res) {
  try {
    const reservationId = Number(req.params.id);
    const db = readDb();

    const reservation = db.reservations.find(r => r.id === reservationId);

    if (!reservation) {
      return res.status(404).json({
        message: 'Резервација није пронађена.'
      });
    }

    reservation.status = 'approved';
    writeDb(db);

    return res.status(200).json({
      message: 'Резервација је одобрена.',
      reservation
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Грешка при одобравању резервације.',
      error: error.message
    });
  }
}

function rejectReservation(req, res) {
  try {
    const reservationId = Number(req.params.id);
    const db = readDb();

    const reservation = db.reservations.find(r => r.id === reservationId);

    if (!reservation) {
      return res.status(404).json({
        message: 'Резервација није пронађена.'
      });
    }

    reservation.status = 'rejected';
    writeDb(db);

    return res.status(200).json({
      message: 'Резервација је одбијена.',
      reservation
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Грешка при одбијању резервације.',
      error: error.message
    });
  }
}

module.exports = {
  getAllReservations,
  getReservationsByUserId,
  createReservation,
  approveReservation,
  rejectReservation
};