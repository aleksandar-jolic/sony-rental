const mongoose = require('mongoose');
const dotenv = require('dotenv');

const User = require('../models/User');
const Game = require('../models/Game');

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Povezan na MongoDB Atlas.');

    const adminEmail = 'admin@sonyrental.com';

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      await User.create({
        name: 'Admin',
        email: adminEmail,
        password: 'admin123',
        isAdmin: true,
      });

      console.log('Admin korisnik je dodat.');
    } else {
      console.log('Admin korisnik već postoji.');
    }

    const initialGames = [
      'Call of Duty',
      'FIFA 2026',
      'Witcher 3',
      'World of Warcraft',
      'PES 2022',
    ];

    for (const gameName of initialGames) {
      const existingGame = await Game.findOne({
        name: { $regex: `^${gameName}$`, $options: 'i' },
      });

      if (!existingGame) {
        await Game.create({ name: gameName });
        console.log(`Dodata igrica: ${gameName}`);
      } else {
        console.log(`Igrica već postoji: ${gameName}`);
      }
    }

    console.log('Seed uspešno završen.');
    process.exit(0);
  } catch (error) {
    console.error('Greška pri seedovanju:', error.message);
    process.exit(1);
  }
}

seed();