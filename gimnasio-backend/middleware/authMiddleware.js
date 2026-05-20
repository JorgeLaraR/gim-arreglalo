const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    
    if (!authHeader) return res.status(403).json({ message: 'Se requiere token' });

    const token = authHeader.split(' ')[1]; // Formato: "Bearer <token>"

    jwt.verify(token, 'secreto_super_seguro_gimnasio', (err, user) => {
        if (err) return res.status(403).json({ message: 'Token inválido' });
        req.user = user; // Guardamos el usuario para usarlo en la ruta
        next();
    });
};