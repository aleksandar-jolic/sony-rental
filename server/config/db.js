const mongoose = require('mongoose');

async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Atlas konekcija uspešna.');
  } catch (error) {
    console.error('Greška pri konekciji na MongoDB:', error.message);
    process.exit(1);
  }
}

module.exports = connectDb;