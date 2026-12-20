const express = require('express');

const app = express();
const PORT = 3000;

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    nombre: 'Inventario Express',
    descripcion: 'API de evaluación Docker'
  });
});

// Ruta de estado del servicio
app.get('/estado', (req, res) => {
  res.json({
    activo: true,
    servicio: 'inventario'
  });
});

// Escuchar en 0.0.0.0 para que sea accesible desde fuera del contenedor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Inventario Express escuchando en el puerto ${PORT}`);
});
