const User = require('../models/User');

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email i lozinka su obavezni.',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(404).json({
        message: 'Korisnik sa tim email-om ne postoji.',
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        message: 'Pogrešna lozinka.',
      });
    }

    return res.status(200).json({
      message: 'Uspešna prijava.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri prijavi.',
      error: error.message,
    });
  }
}

async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Ime, email i lozinka su obavezni.',
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(409).json({
        message: 'Korisnik sa tim email-om već postoji.',
      });
    }

    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      isAdmin: false,
    });

    return res.status(201).json({
      message: 'Registracija uspešna.',
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        isAdmin: newUser.isAdmin,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Greška pri registraciji.',
      error: error.message,
    });
  }
}

module.exports = {
  login,
  register,
};