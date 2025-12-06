const express = require('express');
const app = express();
const path = require('path');
const viajeController = require('./controllers/viajeController');

// Configuración
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ... (código anterior)

// Rutas
app.get('/', viajeController.index);
app.get('/crear', viajeController.formCrear);
app.post('/crear', viajeController.guardarViaje);
app.get('/viaje/:id', viajeController.detalle);
app.post('/viaje/:id/gasto', viajeController.agregarGasto);

// --- AGREGA ESTA LÍNEA ---
app.post('/viaje/borrar/:id', viajeController.borrarViaje);



// Servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✈️  TravelLog corriendo en http://localhost:${PORT}`);
});