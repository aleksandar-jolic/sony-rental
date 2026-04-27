const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDb = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const gameRoutes = require('./routes/gameRoutes');
const reservationRoutes = require('./routes/reservationRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

connectDb();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Sony Rental backend radi.');
});

app.use('/api/auth', authRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/reservations', reservationRoutes);

app.listen(PORT, () => {
  console.log(`Server je pokrenut na portu ${PORT}`);
});