const Reservation = require('../models/Reservation');
const User = require('../models/User');

function normalizeDate(dateValue) {
  const date = new Date(dateValue);
  date.setHours(0, 0, 0, 0);
  return date;
}

function rangesOverlap(start1, end1, start2, end2) {
  return start1 <= end2 && start2 <= end1;
}

async function getAllReservations(req, res) {
  try {
    const reservations = await Reservation.find()
      .populate('userId', 'name email isAdmin')
      .sort({ createdAt: -1 });

    const formatted = reservations.map((reservation) => ({
      id: reservation._id,
      startDate: reservation.startDate,
      endDate: reservation.endDate,
      status: reservation.status,
      userId: reservation.userId?._id,
      user: reservation.userId
        ? {
            id: reservation.userId._id,
            name: reservation.userId.name,
            email: reservation.userId.email,
            isAdmin: reservation.userId.isAdmin,
          }
        : null,
    }));

    return res.status(200).json(formatted);
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri čitanju rezervacija.',
      error: error.message,
    });
  }
}

async function getReservationsByUserId(req, res) {
  try {
    const userId = req.params.userId;

    const reservations = await Reservation.find({ userId })
      .populate('userId', 'name email isAdmin')
      .sort({ createdAt: -1 });

    const formatted = reservations.map((reservation) => ({
      id: reservation._id,
      startDate: reservation.startDate,
      endDate: reservation.endDate,
      status: reservation.status,
      userId: reservation.userId?._id,
      user: reservation.userId
        ? {
            id: reservation.userId._id,
            name: reservation.userId.name,
            email: reservation.userId.email,
            isAdmin: reservation.userId.isAdmin,
          }
        : null,
    }));

    return res.status(200).json(formatted);
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri čitanju korisničkih rezervacija.',
      error: error.message,
    });
  }
}

async function createReservation(req, res) {
  try {
    const { startDate, endDate, userId } = req.body;

    if (!startDate || !endDate || !userId) {
      return res.status(400).json({
        message: 'startDate, endDate i userId su obavezni.',
      });
    }

    const existingUser = await User.findById(userId);

    if (!existingUser) {
      return res.status(404).json({
        message: 'Korisnik nije pronađen.',
      });
    }

    const start = normalizeDate(startDate);
    const end = normalizeDate(endDate);

    if (end < start) {
      return res.status(400).json({
        message: 'Krajnji datum ne može biti pre početnog.',
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      return res.status(400).json({
        message: 'Nije moguće rezervisati prošle datume.',
      });
    }

    const existingReservations = await Reservation.find({
      status: { $ne: 'rejected' },
    });

    const conflictingReservation = existingReservations.find((reservation) => {
      const existingStart = normalizeDate(reservation.startDate);
      const existingEnd = normalizeDate(reservation.endDate);

      return rangesOverlap(start, end, existingStart, existingEnd);
    });

    if (conflictingReservation) {
      return res.status(409).json({
        message: 'Izabrani period sadrži već rezervisane datume.',
      });
    }

    const newReservation = await Reservation.create({
      startDate,
      endDate,
      userId,
      status: 'pending',
    });

    const populatedReservation = await Reservation.findById(newReservation._id)
      .populate('userId', 'name email isAdmin');

    return res.status(201).json({
      message: 'Rezervacija je uspešno kreirana.',
      reservation: {
        id: populatedReservation._id,
        startDate: populatedReservation.startDate,
        endDate: populatedReservation.endDate,
        status: populatedReservation.status,
        userId: populatedReservation.userId?._id,
        user: populatedReservation.userId
          ? {
              id: populatedReservation.userId._id,
              name: populatedReservation.userId.name,
              email: populatedReservation.userId.email,
              isAdmin: populatedReservation.userId.isAdmin,
            }
          : null,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri kreiranju rezervacije.',
      error: error.message,
    });
  }
}

async function approveReservation(req, res) {
  try {
    const reservationId = req.params.id;

    const reservation = await Reservation.findById(reservationId);

    if (!reservation) {
      return res.status(404).json({
        message: 'Rezervacija nije pronađena.',
      });
    }

    reservation.status = 'approved';
    await reservation.save();

    const populatedReservation = await Reservation.findById(reservation._id)
      .populate('userId', 'name email isAdmin');

    return res.status(200).json({
      message: 'Rezervacija je odobrena.',
      reservation: {
        id: populatedReservation._id,
        startDate: populatedReservation.startDate,
        endDate: populatedReservation.endDate,
        status: populatedReservation.status,
        userId: populatedReservation.userId?._id,
        user: populatedReservation.userId
          ? {
              id: populatedReservation.userId._id,
              name: populatedReservation.userId.name,
              email: populatedReservation.userId.email,
              isAdmin: populatedReservation.userId.isAdmin,
            }
          : null,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri odobravanju rezervacije.',
      error: error.message,
    });
  }
}

async function rejectReservation(req, res) {
  try {
    const reservationId = req.params.id;

    const reservation = await Reservation.findById(reservationId);

    if (!reservation) {
      return res.status(404).json({
        message: 'Rezervacija nije pronađena.',
      });
    }

    reservation.status = 'rejected';
    await reservation.save();

    const populatedReservation = await Reservation.findById(reservation._id)
      .populate('userId', 'name email isAdmin');

    return res.status(200).json({
      message: 'Rezervacija je odbijena.',
      reservation: {
        id: populatedReservation._id,
        startDate: populatedReservation.startDate,
        endDate: populatedReservation.endDate,
        status: populatedReservation.status,
        userId: populatedReservation.userId?._id,
        user: populatedReservation.userId
          ? {
              id: populatedReservation.userId._id,
              name: populatedReservation.userId.name,
              email: populatedReservation.userId.email,
              isAdmin: populatedReservation.userId.isAdmin,
            }
          : null,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri odbijanju rezervacije.',
      error: error.message,
    });
  }
}

module.exports = {
  getAllReservations,
  getReservationsByUserId,
  createReservation,
  approveReservation,
  rejectReservation,
};