const Game = require('../models/Game');

async function getAllGames(req, res) {
  try {
    const games = await Game.find().sort({ createdAt: -1 });
    return res.status(200).json(
      games.map((game) => ({
        id: game._id,
        name: game.name,
      }))
    );
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri čitanju igara.',
      error: error.message,
    });
  }
}

async function createGame(req, res) {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: 'Naziv igre je obavezan.',
      });
    }

    const existingGame = await Game.findOne({
      name: { $regex: `^${name.trim()}$`, $options: 'i' },
    });

    if (existingGame) {
      return res.status(409).json({
        message: 'Igra sa tim nazivom već postoji.',
      });
    }

    const newGame = await Game.create({
      name: name.trim(),
    });

    return res.status(201).json({
      message: 'Igra je uspešno dodata.',
      game: {
        id: newGame._id,
        name: newGame.name,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri dodavanju igre.',
      error: error.message,
    });
  }
}

async function deleteGame(req, res) {
  try {
    const gameId = req.params.id;

    const deletedGame = await Game.findByIdAndDelete(gameId);

    if (!deletedGame) {
      return res.status(404).json({
        message: 'Igra nije pronađena.',
      });
    }

    return res.status(200).json({
      message: 'Igra je uspešno obrisana.',
      game: {
        id: deletedGame._id,
        name: deletedGame.name,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri brisanju igre.',
      error: error.message,
    });
  }
}

module.exports = {
  getAllGames,
  createGame,
  deleteGame,
};