const sql = require('mssql/msnodesqlv8');
require('dotenv').config();

const config = {
    // Aquí usamos la cadena que definimos con las dobles barras \\
    connectionString: "Driver={ODBC Driver 18 for SQL Server};Server=DESKTOP-LMEFOGG\\jorge;Database=GimnasioUnivo;Trusted_Connection=yes;",
    driver: 'msnodesqlv8'
};

module.exports = { sql, config };