// Importar la librería pg
const { Client } = require("pg");

// Crear la conexión
const client = new Client({
  user: "postgres",          // 👈 tu usuario de PostgreSQL
  host: "localhost",         // o 127.0.0.1
  database: "Simulador",     // 👈 tu base de datos
  password: "1234", // 👈 la clave que usas en PostgreSQL
  port: 5432                 // puerto por defecto
});

// Conectar
client.connect()
  .then(() => console.log("✅ Conectado a PostgreSQL"))
  .catch(err => console.error("❌ Error de conexión", err))
  .finally(() => client.end());
