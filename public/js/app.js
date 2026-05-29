const lista =
    document.getElementById("listaTareas");

const notificaciones =
    document.getElementById("notificaciones");

const listaUsuarios =
    document.getElementById("listaUsuarios");

let idEditando = null;

// ======================================
// CARGAR TAREAS
// ======================================
async function cargarTareas() {

    const respuesta =
        await fetch("/api/tareas");

    const tareas =
        await respuesta.json();

    lista.innerHTML = "";

    notificaciones.innerHTML = "";

    listaUsuarios.innerHTML = "";

    // ==================================
    // FECHA ACTUAL
    // ==================================
    const fechaActual = new Date();

    const hoy =
        fechaActual.getFullYear() + "-" +
        String(fechaActual.getMonth() + 1)
        .padStart(2, "0") + "-" +
        String(fechaActual.getDate())
        .padStart(2, "0");

    // ==================================
    // USUARIOS SIN REPETIR
    // ==================================
    const usuariosUnicos = [];

    tareas.forEach((tarea) => {

        // ===============================
        // ALERTAS
        // ===============================
        if (
            String(tarea.fecha).trim()
            === String(hoy).trim()
        ) {

            const alerta =
                document.createElement("div");

            alerta.className = "alerta";

            alerta.innerHTML = `
                🔔 Hoy vence:
                <strong>${tarea.titulo}</strong>
            `;

            notificaciones.appendChild(alerta);
        }

        // ===============================
        // TAREAS VENCIDAS
        // ===============================
        if (tarea.fecha < hoy) {

            const vencida =
                document.createElement("div");

            vencida.className = "alerta";

            vencida.style.background = "red";

            vencida.style.color = "white";

            vencida.innerHTML = `
                ⚠️ Tarea vencida:
                <strong>${tarea.titulo}</strong>
            `;

            notificaciones.appendChild(vencida);
        }

        // ===============================
        // TARJETA TAREA
        // ===============================
        const item =
            document.createElement("li");

        item.innerHTML = `
            <h2>${tarea.titulo}</h2>

            <p>
                👤 Usuario:
                ${tarea.usuario}
            </p>

            <p>
                📅 Fecha:
                ${tarea.fecha}
            </p>

            <p>
                📌 Estado:
                ${tarea.estado}
            </p>
        `;

        // ===============================
        // BOTÓN EDITAR
        // ===============================
        const btnEditar =
            document.createElement("button");

        btnEditar.innerText =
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

        // ===============================
        // BOTÓN ELIMINAR
        // ===============================
        const btnEliminar =
            document.createElement("button");

        btnEliminar.innerText =
            "🗑️ Eliminar";

        btnEliminar.onclick = () => {

            eliminarTarea(tarea.id);
        };

        item.appendChild(btnEditar);

        item.appendChild(btnEliminar);

        lista.appendChild(item);

        // ===============================
        // LISTA USUARIOS
        // ===============================
        if (
            !usuariosUnicos.includes(
                tarea.usuario
            )
        ) {

            usuariosUnicos.push(
                tarea.usuario
            );

            const usuarioItem =
                document.createElement("li");

            usuarioItem.innerHTML = `
                👤 ${tarea.usuario}
            `;

            listaUsuarios.appendChild(
                usuarioItem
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

    // ==================================
    // EDITAR
    // ==================================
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

        // ==================================
        // CREAR
        // ==================================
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

    document.getElementById("titulo").value =
        "";

    document.getElementById("usuario").value =
        "";

    document.getElementById("fecha").value =
        "";

    document.getElementById("estado").value =
        "Pendiente";
}

// ======================================
// TEMA OSCURO
// ======================================
document.getElementById("temaBtn")
.addEventListener("click", () => {

    document.body.classList.toggle("dark");
});

// ======================================
// COLOR CORPORATIVO
// ======================================
const colorTema =
    document.getElementById("colorTema");

if(colorTema){

    colorTema.addEventListener("input", () => {

        const color = colorTema.value;

        document.querySelector("header")
        .style.background = color;

        document.querySelector(".sidebar")
        .style.background = color;

        document.querySelectorAll("button")
        .forEach((btn) => {

            btn.style.background = color;
        });
    });
}

// ======================================
// INICIAR
// ======================================
cargarTareas();