require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const photoRoutes = require('./routes/photos');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Udostępnienie folderu uploads statycznie (żeby frontend widział zdjęcia)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Połączenie z MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB połączone'))
    .catch((err) => console.log(err));

// Trasy
app.use('/api/auth', authRoutes);
app.use('/api/photos', photoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serwer działa na porcie ${PORT}`));