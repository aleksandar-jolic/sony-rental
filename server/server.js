// Glavni fajl za pokretanje servera


const express = require('express');
const cors = require('cors');

const { ensureDbExists } = require('./services/dbService');
const gameRoutes = require('./routes/gameRoutes');
const reservationRoutes = require('./routes/reservationRoutes');

const app = express();
const PORT = 5050;

ensureDbExists();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Sony Rental backend radi.');
});

app.use('/api/games', gameRoutes);
app.use('/api/reservations', reservationRoutes);

app.listen(PORT, () => {
  console.log(`Server je pokrenut na portu ${PORT}`);
});