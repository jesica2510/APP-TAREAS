const lista = document.getElementById("listaTareas");
const notificaciones = document.getElementById("notificaciones");
const listaUsuarios = document.getElementById("listaUsuarios");

let idEditando = null;

// ======================================
// CARGAR TAREAS
// ======================================
async function cargarTareas() {

    const respuesta = await fetch("/api/tareas");
    const tareas = await respuesta.json();

    lista.innerHTML = "";
    notificaciones.innerHTML = "";
    listaUsuarios.innerHTML = "";

    const listaCalendario =
        document.getElementById("listaCalendario");

    if (listaCalendario) {
        listaCalendario.innerHTML = "";
    }

    // FECHA ACTUAL
    const fechaActual = new Date();

    const hoy =
        fechaActual.getFullYear() + "-" +
        String(fechaActual.getMonth() + 1).padStart(2, "0") + "-" +
        String(fechaActual.getDate()).padStart(2, "0");

    // USUARIOS SIN REPETIR
    const usuariosUnicos = [];

    tareas.forEach((tarea) => {

        // ==========================
        // CALENDARIO
        // ==========================
        if (listaCalendario) {

            const fechaItem =
                document.createElement("li");

            fechaItem.className = "eventoCalendario";

            fechaItem.innerHTML = `
                <strong>📅 ${tarea.fecha}</strong>
                <br>
                📝 ${tarea.titulo}
                <br>
                👤 ${tarea.usuario}
            `;

            listaCalendario.appendChild(fechaItem);
        }

        // ==========================
        // ALERTA HOY
        // ==========================
        if (tarea.fecha === hoy) {

            const alerta =
                document.createElement("div");

            alerta.className =
                "alerta hoy";

            alerta.innerHTML =
                `🔔 Hoy vence: <strong>${tarea.titulo}</strong>`;

            notificaciones.appendChild(alerta);
        }

        // ==========================
        // ALERTA VENCIDA
        // ==========================
        if (tarea.fecha < hoy) {

            const alerta =
                document.createElement("div");

            alerta.className =
                "alerta vencida";

            alerta.innerHTML =
                `⚠️ Tarea vencida: <strong>${tarea.titulo}</strong>`;

            notificaciones.appendChild(alerta);
        }

        // ==========================
        // TARJETA TAREA
        // ==========================
        const item =
            document.createElement("li");

        item.innerHTML = `
            <h2>${tarea.titulo}</h2>
            <p>👤 Usuario: ${tarea.usuario}</p>
            <p>📅 Fecha: ${tarea.fecha}</p>
            <p>📌 Estado: ${tarea.estado}</p>
        `;

        // BOTÓN EDITAR
        const btnEditar =
            document.createElement("button");

        btnEditar.textContent =
            "✏️ Editar";

        btnEditar.onclick = () => {

            idEditando = tarea.id;

            document.getElementById("titulo").value =
                tarea.titulo;

            document.getElementById("usuario").value =
                tarea.usuario;

            document.getElementById("fecha").value =
                tarea.fecha;

            document.getElementById("estado").value =
                tarea.estado;
        };

        // BOTÓN ELIMINAR
        const btnEliminar =
            document.createElement("button");

        btnEliminar.textContent =
            "🗑️ Eliminar";

        btnEliminar.onclick = () => {

            eliminarTarea(tarea.id);
        };

        item.appendChild(btnEditar);
        item.appendChild(btnEliminar);

        lista.appendChild(item);

        // ==========================
        // USUARIOS
        // ==========================
        if (!usuariosUnicos.includes(tarea.usuario)) {

            usuariosUnicos.push(
                tarea.usuario
            );

            const usuario =
                document.createElement("li");

            usuario.textContent =
                `👤 ${tarea.usuario}`;

            listaUsuarios.appendChild(
                usuario
            );
        }
    });
}

// ======================================
// GUARDAR TAREA
// ======================================
async function guardarTarea() {

    const tarea = {

        titulo:
            document.getElementById("titulo").value,

        usuario:
            document.getElementById("usuario").value,

        fecha:
            document.getElementById("fecha").value,

        estado:
            document.getElementById("estado").value
    };

    if (idEditando !== null) {

        await fetch(`/api/tareas/${idEditando}`, {

            method: "PUT",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify(tarea)
        });

        idEditando = null;

    } else {

        await fetch("/api/tareas", {

            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify(tarea)
        });
    }

    limpiarFormulario();
    cargarTareas();
}

// ======================================
// ELIMINAR
// ======================================
async function eliminarTarea(id) {

    await fetch(`/api/tareas/${id}`, {

        method: "DELETE"
    });

    cargarTareas();
}

// ======================================
// LIMPIAR
// ======================================
function limpiarFormulario() {

    document.getElementById("titulo").value = "";
    document.getElementById("usuario").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("estado").value = "Pendiente";
}

// ======================================
// TEMA OSCURO
// ======================================
function activarTemaOscuro() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem(
            "tema",
            "dark"
        );

    } else {

        localStorage.setItem(
            "tema",
            "light"
        );
    }
}

// ======================================
// COLOR CORPORATIVO
// ======================================
const colorTema =
    document.getElementById("colorTema");

if (colorTema) {

    colorTema.addEventListener("input", () => {

        const color =
            colorTema.value;

        document.documentElement.style.setProperty(
            "--color-principal",
            color
        );

        localStorage.setItem(
            "colorTema",
            color
        );
    });
}

// ======================================
// INICIO
// ======================================
window.onload = () => {

    // Tema guardado
    if (
        localStorage.getItem("tema")
        === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );
    }

    // Color guardado
    const colorGuardado =
        localStorage.getItem("colorTema");

    if (colorGuardado) {

        document.documentElement.style.setProperty(
            "--color-principal",
            colorGuardado
        );

        if (colorTema) {
            colorTema.value =
                colorGuardado;
        }
    }

    cargarTareas();
};