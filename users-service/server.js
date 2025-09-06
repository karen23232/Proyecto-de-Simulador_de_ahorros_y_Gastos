require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { pool } = require('./db');


const app = express();
app.use(cors());
app.use(express.json());


app.get('/health', (_req, res) => res.json({ ok: true, service: 'users' }));


app.post('/api/registrar', async (req, res) => {
let { cedula, nombre, correo, contrasena } = req.body;
if (!cedula || !nombre || !correo || !contrasena) {
return res.status(400).json({ success: false, error: 'Todos los campos son obligatorios' });
}
const cedulaNum = parseInt(cedula, 10);
if (isNaN(cedulaNum) || cedulaNum < 1) {
return res.status(400).json({ success: false, error: 'Cédula inválida' });
}


try {
const result = await pool.query(
'INSERT INTO usuarios (cedula, nombre, correo, contrasena) VALUES ($1, $2, $3, $4) RETURNING *',
[cedulaNum, nombre, correo, contrasena]
);
res.json({ success: true, user: result.rows[0] });
} catch (err) {
console.error('Error registrar:', err?.message || err);
res.status(500).json({ success: false, error: err.message });
}
});


app.post('/api/login', async (req, res) => {
const { correo, contrasena } = req.body;
if (!correo || !contrasena) {
return res.status(400).json({ success: false, error: 'Correo y contraseña son obligatorios' });
}
try {
const result = await pool.query('SELECT * FROM usuarios WHERE correo = $1 AND contrasena = $2', [correo, contrasena]);
if (result.rows.length === 0) return res.status(401).json({ success: false, error: 'Correo o contraseña incorrectos' });
res.json({ success: true, user: result.rows[0] });
} catch (err) {
console.error('Error login:', err?.message || err);
res.status(500).json({ success: false, error: err.message });
}
});

const path = require("path");

// Servir la carpeta frontend
app.use(express.static(path.join(__dirname, "frontend")));
// Ruta raíz para servir index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`users-service escuchando en :${PORT}`));