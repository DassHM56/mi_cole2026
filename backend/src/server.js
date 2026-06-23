const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { getPool } = require('./config/db');

const colegiosRoutes = require('./routes/colegios');
const usuariosRoutes = require('./routes/usuarios');
const resenasRoutes = require('./routes/resenas');
const respuestasRoutes = require('./routes/respuestas');
const contactosRoutes = require('./routes/contactos');
const serviciosRoutes = require('./routes/servicios');
const authRoutes = require('./routes/auth');

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://192.168.1.39:3000'],
  credentials: true,
}));
app.use(express.json());

app.use('/api/colegios', colegiosRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/resenas', resenasRoutes);
app.use('/api/respuestas', respuestasRoutes);
app.use('/api/contactos', contactosRoutes);
app.use('/api/servicios', serviciosRoutes);
app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'MiCole API funcionando' });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await getPool();
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

startServer();
