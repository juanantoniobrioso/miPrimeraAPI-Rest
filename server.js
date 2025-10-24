// Importar el módulo de Express
import express from "express";
//const express = require('express');
const clientesRoutes = require('./routes/clientesRoutes');
// Crear una instancia de la aplicación Express
const app = express();
// Middleware para poder procesar datos en formato JSON
app.use(express.json());
app.use('/clientes', clientesRoutes);

//Lanzar servidor
const PORT=3000;
app.listen(3000, () => {
    console.log('Servidor escuchando en http://localhost:3000');
});



/*
// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
    res.send("Hola soy Juan Antoniogtggtttttttg");
});

//http://localhost:3001/clientes
app.get("/clientes", (req, res) => {

    //http://localhost:3001/clientes?nombre=Juan
    const nombre=req.query.nombre;

    //http://localhost:3001/clientes?nombre=Juan&apellido=Brioso
    const apellido=req.query.apellido;

    if(apellido==null){
        res.send("Listado de clientes: " + nombre);
    }else{
        res.send("Listado de clientes: " + nombre + " " + apellido);
    }

    
});

//http://localhost:3001/clientes/1
app.get("/clientes/:id", (req, res) => {
    //Params
    const id=req.params.id;

    res.send("Listado de clientes: " + id);

});

app.get("/productos", (req, res) => {
    res.send("Listado de productos");
});

app.post("/productos", (req, res) => {

    const contenido = req.body;
    const otronombre = req.query.otronombre;

    /*for (let index = 0; index < contenido.length; index++) {
        const element = contenido[index];
        console.log(element);
    }
    */


/*
    console.log(contenido);
    res.send("Listado de productos, es una llamada por POST " + otronombre + " " + contenido.nombre + " " + contenido.apellido);
});

app.put("/productos", (req, res) => {
    res.send("Listado de productos, es una llamada por PUT");
});

app.get("/pedidos", (req, res) => {
    res.send("Listado de pedidos");
});
// Definir el puerto donde escuchará el servidor
const PORT = 3001;
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});
*/