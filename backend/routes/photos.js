const express = require('express');
const multer = require('multer');
const Photo = require('../models/Photo');
const authMiddleware = require('../middleware/authMiddleware'); // Musisz stworzyć middleware weryfikujący token JWT
const router = express.Router();

// Konfiguracja Multer (zapisywanie plików)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Upewnij się, że ten folder istnieje!
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    },
});
const upload = multer({ storage });

// Pobierz wszystkie zdjęcia
router.get('/', async (req, res) => {
    try {
        const photos = await Photo.find().sort({ createdAt: -1 }).populate('user', 'username');
        res.json(photos);
    } catch (err) {
        res.status(500).json({ error: 'Błąd pobierania zdjęć' });
    }
});

// Pobierz pojedyncze zdjęcie
router.get('/:id', async (req, res) => {
    try {
        const photo = await Photo.findById(req.params.id).populate('user', 'username');
        if (!photo) return res.status(404).json({ message: 'Zdjęcie nie znalezione' });
        res.json(photo);
    } catch (err) {
        res.status(500).json({ error: 'Błąd pobierania zdjęcia' });
    }
});

// Usuń zdjęcie (Wymaga zalogowania i bycia właścicielem lub adminem)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const photo = await Photo.findById(req.params.id);
        if (!photo) return res.status(404).json({ message: 'Zdjęcie nie znalezione' });

        // Sprawdź uprawnienia: Autor zdjęcia LUB Admin
        // req.user pochodzi z middleware (dekodowany token)
        // Zakładamy, że w tokenie mamy role LUB pobieramy usera z bazy jeśli w tokenie nie ma roli.
        // W poprzednim kroku dodaliśmy role do tokena.

        if (photo.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Brak uprawnień do usunięcia tego zdjęcia' });
        }

        await Photo.findByIdAndDelete(req.params.id);

        // Opcjonalnie: Usuń plik z dysku (fs.unlink)
        // const fs = require('fs');
        // fs.unlink(photo.imageUrl, (err) => { if(err) console.error(err); });

        res.json({ message: 'Zdjęcie usunięte pomyślnie' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Błąd podczas usuwania zdjęcia' });
    }
});

// Dodaj zdjęcie (wymaga zalogowania - authMiddleware)
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const newPhoto = new Photo({
            title: req.body.title,
            imageUrl: req.file.path, // Ścieżka z Multera
            user: req.user.id, // ID z tokena JWT
        });
        await newPhoto.save();
        res.status(201).json(newPhoto);
    } catch (err) {
        res.status(500).json({ error: 'Błąd podczas dodawania zdjęcia' });
    }
});

module.exports = router;