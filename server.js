const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

const PORT = 3000;

app.use(bodyParser.json());

app.use(express.static("public"));

let tareas = [];

// ==========================
// PÁGINA
// ==========================
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "views", "index.html")
    );
});

// ==========================
// OBTENER
// ==========================
app.get("/api/tareas", (req, res) => {

    res.json(tareas);
});

// ==========================
// CREAR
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

    res.json(nueva);
});

// ==========================
// EDITAR
// ==========================
app.put("/api/tareas/:id", (req, res) => {

    const id = Number(req.params.id);

    const tarea = tareas.find(
        t => t.id === id
    );

    if (tarea) {

        tarea.titulo = req.body.titulo;

        tarea.usuario = req.body.usuario;

        tarea.fecha = req.body.fecha;

        tarea.estado = req.body.estado;
    }

    res.json({
        mensaje: "Actualizada"
    });
});

// ==========================
// ELIMINAR
// ==========================
app.delete("/api/tareas/:id", (req, res) => {

    const id = Number(req.params.id);

    tareas = tareas.filter(
        t => t.id !== id
    );

    res.json({
        mensaje: "Eliminada"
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