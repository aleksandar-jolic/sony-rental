const { readDb } = require('../services/dbService');

function getAllGames(req, res) {
  try {
    const db = readDb();
    return res.status(200).json(db.games);
  } catch (error) {
    return res.status(500).json({
      message: 'Грешка при читању игара.',
      error: error.message
    });
  }
}

module.exports = {
  getAllGames
};