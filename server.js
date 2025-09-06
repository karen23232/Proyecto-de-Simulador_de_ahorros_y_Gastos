const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json()); // para leer JSON enviado desde la página

// Servir archivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de PostgreSQL
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Simulador",
  password: "1234",
  port: 5432,
});

// Ruta para la página principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta para registrar un usuario
app.post("/api/registrar", async (req, res) => {
  const { cedula, nombre, correo, contrasena } = req.body;
  
  try {
    // Verificar si el usuario ya existe
    const existeUsuario = await pool.query(
      'SELECT * FROM usuario WHERE correo = $1 OR cedula = $2',
      [correo, cedula]
    );
    
    if (existeUsuario.rows.length > 0) {
      return res.status(400).json({ 
        success: false, 
        error: "Ya existe un usuario con esa cédula o correo" 
      });
    }
    
    const result = await pool.query(
      `INSERT INTO usuario (cedula, nombre, correo, contrasena)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [cedula, nombre, correo, contrasena]
    );
    
    res.status(201).json({ 
      success: true, 
      mensaje: "Usuario registrado correctamente",
      user: result.rows[0]
    });
  } catch (err) {
    console.error('Error al registrar usuario:', err);
    res.status(500).json({ 
      success: false, 
      error: "Error interno del servidor al registrar usuario" 
    });
  }
});

// Ruta para login
app.post("/api/login", async (req, res) => {
  const { correo, contrasena } = req.body;
  
  try {
    const result = await pool.query(
      'SELECT * FROM usuario WHERE correo = $1 AND contrasena = $2',
      [correo, contrasena]
    );
    
    if (result.rows.length > 0) {
      res.json({ 
        success: true, 
        mensaje: "Login exitoso",
        user: {
          id: result.rows[0].id,
          nombre: result.rows[0].nombre,
          correo: result.rows[0].correo
        }
      });
    } else {
      res.status(401).json({ 
        success: false, 
        error: "Correo o contraseña incorrectos" 
      });
    }
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ 
      success: false, 
      error: "Error interno del servidor" 
    });
  }
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});