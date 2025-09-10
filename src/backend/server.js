const express = require('express');
const cors = require('cors');
const usersRoutes = require('./routes/users'); // importa rutas de usuarios

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/users', usersRoutes); // Ejemplo: POST a http://localhost:3001/api/users/register

// Ruta base para probar
app.get('/', (req, res) => {
  res.send('Servidor backend funcionando correctamente');
});

// Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
