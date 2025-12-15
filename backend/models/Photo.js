const mongoose = require('mongoose');

const PhotoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    imageUrl: { type: String, required: true }, // Ścieżka do pliku
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Kto dodał
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Photo', PhotoSchema);