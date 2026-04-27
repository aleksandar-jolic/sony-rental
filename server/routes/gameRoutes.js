const express = require('express');
const {
  getAllGames,
  createGame,
  deleteGame,
} = require('../controllers/gameController');

const router = express.Router();

router.get('/', getAllGames);
router.post('/', createGame);
router.delete('/:id', deleteGame);

module.exports = router;