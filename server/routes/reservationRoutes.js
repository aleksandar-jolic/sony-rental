const express = require('express');
const {
  getAllReservations,
  getReservationsByUserId,
  createReservation,
  approveReservation,
  rejectReservation
} = require('../controllers/reservationController');

const router = express.Router();

router.get('/', getAllReservations);
router.get('/user/:userId', getReservationsByUserId);
router.post('/', createReservation);
router.patch('/:id/approve', approveReservation);
router.patch('/:id/reject', rejectReservation);

module.exports = router;