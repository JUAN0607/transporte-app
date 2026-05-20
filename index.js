const express = require('express');
const cors    = require('cors');
const app     = express();

// Added new comment
//New comment

app.use(cors());



app.use(express.json());

const usuariosRoutes = require('./src/routes/usuarios');
app.use('/api/usuarios', usuariosRoutes);

app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor de transporte funcionando' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
