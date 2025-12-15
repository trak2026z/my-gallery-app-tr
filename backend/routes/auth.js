const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// REJESTRACJA
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Sprawdź czy użytkownik istnieje
        let user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ message: 'Użytkownik już istnieje' });
        }

        // Hashowanie hasła
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Tworzenie użytkownika
        user = new User({
            username,
            password: hashedPassword,
        });

        await user.save();
        res.status(201).json({ message: 'Użytkownik utworzony' });
    } catch (err) {
        res.status(500).json({ message: 'Błąd serwera' });
    }
});

// LOGOWANIE
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Sprawdź czy użytkownik istnieje
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'Nieprawidłowe dane logowania' });
        }

        // Sprawdź hasło
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Nieprawidłowe dane logowania' });
        }

        // Wygeneruj token JWT
        // Wygeneruj token JWT
        const payload = { id: user._id, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });

        res.json({ token, userId: user._id, username: user.username, role: user.role });
    } catch (err) {
        res.status(500).json({ message: 'Błąd serwera' });
    }
});

module.exports = router;