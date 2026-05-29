const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Puerto para Render o localhost
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static("public"));

// Almacenamiento temporal de tareas
let tareas = [];

// ==========================
// PÁGINA PRINCIPAL
// ==========================
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "views", "index.html")
    );
});

// ==========================
// OBTENER TAREAS
// ==========================
app.get("/api/tareas", (req, res) => {
    res.json(tareas);
});

// ==========================
// CREAR TAREA
// ==========================
app.post("/api/tareas", (req, res) => {

    const nueva = {
        id: Date.now(),
        titulo: req.body.titulo,
        usuario: req.body.usuario,
        fecha: req.body.fecha,
        estado: req.body.estado
    };

    tareas.push(nueva);

    res.status(201).json(nueva);
});

// ==========================
// EDITAR TAREA
// ==========================
app.put("/api/tareas/:id", (req, res) => {

    const id = Number(req.params.id);

    const tarea = tareas.find(
        t => t.id === id
    );

    if (!tarea) {
        return res.status(404).json({
            mensaje: "Tarea no encontrada"
        });
    }

    tarea.titulo = req.body.titulo;
    tarea.usuario = req.body.usuario;
    tarea.fecha = req.body.fecha;
    tarea.estado = req.body.estado;

    res.json({
        mensaje: "Tarea actualizada",
        tarea
    });
});

// ==========================
// ELIMINAR TAREA
// ==========================
app.delete("/api/tareas/:id", (req, res) => {

    const id = Number(req.params.id);

    tareas = tareas.filter(
        t => t.id !== id
    );

    res.json({
        mensaje: "Tarea eliminada"
    });
});

// ==========================
// SERVIDOR
// ==========================
app.listen(PORT, () => {
    console.log(
        `Servidor iniciado en http://localhost:${PORT}`
    );
});