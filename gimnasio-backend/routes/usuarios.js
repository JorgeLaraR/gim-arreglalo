const express = require('express');
const router = express.Router();
const { sql, config } = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware'); // <--- Importas el middleware

// Ahora le agregamos 'authMiddleware' como segundo parámetro
router.get('/', authMiddleware, async (req, res) => {
    try {
        const pool = await new sql.ConnectionPool(config).connect();
        const result = await pool.request().query('SELECT * FROM Usuarios');
        res.json(result.recordset);
        pool.close();
    } catch (err) {
        res.status(500).send('Error al consultar la base de datos');
    }
});

module.exports = router;