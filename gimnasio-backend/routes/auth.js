const express = require('express');
const router = express.Router();
const { sql, config } = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// La clave secreta debería estar en el archivo .env, pero por ahora usaremos esta:
const JWT_SECRET = 'secreto_super_seguro_gimnasio';

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const pool = await new sql.ConnectionPool(config).connect();
        
        // Buscamos el usuario por email
        const result = await pool.request()
            .input('email', sql.VarChar, email)
            .query('SELECT u.*, r.nombre_rol FROM usuarios u JOIN roles r ON u.rol_id = r.id WHERE u.email = @email');

        if (result.recordset.length === 0) {
            return res.status(401).json({ message: 'Usuario no encontrado' });
        }

        const usuario = result.recordset[0];

        // Comparamos la contraseña (usando el hash de ejemplo que insertamos)
        const esValida = await bcrypt.compare(password, usuario.password);

        if (!esValida) {
            return res.status(401).json({ message: 'Contraseña incorrecta' });
        }

        // Generamos el Token
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email, rol: usuario.nombre_rol },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ message: 'Login exitoso', token, rol: usuario.nombre_rol });
        pool.close();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;