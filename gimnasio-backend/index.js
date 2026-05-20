require('dotenv').config(); 
const express = require('express');
const { sql, config } = require('./config/db');
const cors = require('cors'); 

const app = express(); // Definimos la app primero

// Middleware
app.use(cors()); // Ahora sí tiene efecto
app.use(express.json()); // Necesario para recibir los datos del Login

// Importación de Rutas
const usuariosRoutes = require('./routes/usuarios'); 
const authRoutes = require('./routes/auth'); 

// Registro de Rutas
app.use('/usuarios', usuariosRoutes);
app.use('/auth', authRoutes); 

// Conexión a BD
async function start() {
    try {
        await new sql.ConnectionPool(config).connect();
        console.log("✅ ¡CONEXIÓN EXITOSA A SQL SERVER!");
    } catch (err) {
        console.error("❌ ERROR AL CONECTAR:", err);
    }
}
start();

app.get('/', (req, res) => res.send('Servidor activo y conectado'));

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));