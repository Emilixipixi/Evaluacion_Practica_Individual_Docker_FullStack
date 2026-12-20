const express = require('express');

const app = express();
// Variables de entorno (puerto 3000 por defecto)
const PORT = process.env.PORT || 3000;
const ENTORNO = process.env.ENTORNO;

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    nombre: 'Inventario Express',
    descripcion: 'API de evaluación Docker',
    entorno: ENTORNO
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
