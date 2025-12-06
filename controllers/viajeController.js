const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, '../data/db.json');

const leerDatos = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const guardarDatos = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

const controller = {
    index: (req, res) => {
        const viajes = leerDatos();
        res.render('index', { viajes });
    },
    formCrear: (req, res) => {
        res.render('create');
    },
    guardarViaje: (req, res) => {
        const viajes = leerDatos();
        viajes.push({
            id: Date.now(),
            destino: req.body.destino,
            fecha: req.body.fecha,
            presupuesto: Number(req.body.presupuesto),
            gastos: []
        });
        guardarDatos(viajes);
        res.redirect('/');
    },
    detalle: (req, res) => {
        const viajes = leerDatos();
        const viaje = viajes.find(v => v.id == req.params.id);
        
        if (!viaje) return res.redirect('/');

        let total = 0;
        if(viaje.gastos) viaje.gastos.forEach(g => total += g.monto);
        
        // Redondeamos a 2 decimales para evitar errores de centavos
        total = Math.round(total * 100) / 100;
        const restante = (viaje.presupuesto - total).toFixed(2);

        res.render('detail', { 
            viaje, 
            total: total.toFixed(2), 
            restante 
        });
    },
    agregarGasto: (req, res) => {
        const viajes = leerDatos();
        const index = viajes.findIndex(v => v.id == req.params.id);
        if (index !== -1) {
            viajes[index].gastos.push({
                concepto: req.body.concepto,
                monto: Number(req.body.monto),
                moneda: req.body.moneda // <--- NUEVO: Guardamos la moneda
            });
            guardarDatos(viajes);
            res.redirect('/viaje/' + req.params.id);
        }
    },
    borrarViaje: (req, res) => {
        const viajes = leerDatos();
        const nuevosViajes = viajes.filter(v => v.id != req.params.id);
        guardarDatos(nuevosViajes);
        res.redirect('/');
    }
};

module.exports = controller;