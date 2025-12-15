const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // 1. Pobierz token z nagłówka (zazwyczaj format: "Bearer TOKEN")
    const token = req.header('Authorization')?.split(' ')[1];

    // 2. Jeśli nie ma tokena, odmów dostępu
    if (!token) {
        return res.status(401).json({ message: 'Brak tokena, autoryzacja odmówiona' });
    }

    // 3. Zweryfikuj token
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Dodajemy dane użytkownika (np. id) do zapytania
        next(); // Przejdź dalej
    } catch (err) {
        res.status(401).json({ message: 'Token jest nieprawidłowy' });
    }
};