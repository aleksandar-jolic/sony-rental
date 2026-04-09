const fs = require('fs');
const path = require('path');

const dataFolderPath = path.join(__dirname, '..', 'data');
const dbFilePath = path.join(dataFolderPath, 'db.json');

const initialData = {
  users: [
    {
      id: 1,
      name: 'Admin',
      email: 'admin@sonyrental.com',
      password: 'admin123',
      isAdmin: true
    }
  ],
  games: [
    { id: 1, name: 'Call of Duty' },
    { id: 2, name: 'FIFA 2026' },
    { id: 3, name: 'Witcher 3' },
    { id: 4, name: 'World of Warcraft' },
    { id: 5, name: 'PES 2022' }
  ],
  reservations: []
};

function ensureDbExists() {
  if (!fs.existsSync(dataFolderPath)) {
    fs.mkdirSync(dataFolderPath, { recursive: true });
  }

  if (!fs.existsSync(dbFilePath)) {
    fs.writeFileSync(dbFilePath, JSON.stringify(initialData, null, 2), 'utf-8');
    console.log('db.json је креиран са почетним подацима.');
  }
}

function readDb() {
  ensureDbExists();

  const rawData = fs.readFileSync(dbFilePath, 'utf-8');
  return JSON.parse(rawData);
}

function writeDb(data) {
  fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

function getNextId(items) {
  if (!items || items.length === 0) {
    return 1;
  }

  return Math.max(...items.map(item => item.id)) + 1;
}

module.exports = {
  ensureDbExists,
  readDb,
  writeDb,
  getNextId
};