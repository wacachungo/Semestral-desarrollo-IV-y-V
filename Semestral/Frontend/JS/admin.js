// Esta validación impide que un usuario normal abra el panel administrativo.
const sesion = verificarRol("admin");

// Personaliza la barra superior con los datos del administrador.
document.getElementById("nombre-admin").textContent =
    sesion.nombre;

document.getElementById("avatar").textContent =
    sesion.nombre.charAt(0).toUpperCase();

// Permite cerrar la sesión desde el menú lateral.
document.getElementById("cerrar-sesion")
    .addEventListener("click", cerrarSesion);


// Estas referencias representan los controles usados para buscar tickets.
const filtroCategoria =
    document.getElementById("filtro-categoria");

const filtroEstado =
    document.getElementById("filtro-estado");

const fechaDesde =
    document.getElementById("fecha-desde");

const fechaHasta =
    document.getElementById("fecha-hasta");


// Se guardan opciones completas para crear las tablas y selectores.
let categorias = [];
let estados = [];


// Llena el filtro de categorías con datos reales del servidor.
async function cargarCategorias() {

    try {

        categorias = await apiGet("/Categorias");

        filtroCategoria.innerHTML =
            '<option value="">Todos</option>';

        categorias.forEach(function (categoria) {

            const opcion = document.createElement("option");

            opcion.value = categoria.idCategoria;
            opcion.textContent = categoria.nombreCategoria;

            filtroCategoria.appendChild(opcion);

        });

    } catch (error) {

        console.error("Error al cargar categorías:", error);

    }
}


// Llena el filtro y los selectores con los estados disponibles.
async function cargarEstados() {

    try {

        estados = await apiGet("/Estados");

        filtroEstado.innerHTML =
            '<option value="">Todos</option>';

        estados.forEach(function (estado) {

            const opcion = document.createElement("option");

            opcion.value = estado.idEstado;
            opcion.textContent = estado.nombreEstado;

            filtroEstado.appendChild(opcion);

        });

    } catch (error) {

        console.error("Error al cargar estados:", error);

    }
}


// Calcula los totales y la cantidad de tickets por categoría.
async function actualizarResumen() {

    try {

        const tickets = await apiGet("/Tickets/todos");

        // Los cuatro contadores muestran la distribución actual.
        document.getElementById("admin-total").textContent =
            tickets.length;

        document.getElementById("admin-pendientes").textContent =
            tickets.filter(ticket =>
                ticket.nombreEstado === "Pendiente"
            ).length;

        document.getElementById("admin-progreso").textContent =
            tickets.filter(ticket =>
                ticket.nombreEstado === "En progreso"
            ).length;

        document.getElementById("admin-solucionados").textContent =
            tickets.filter(ticket =>
                ticket.nombreEstado === "Solucionado"
            ).length;


        // Construye una lista con el número de tickets de cada categoría.
        let contenido = "";

        categorias.forEach(function (categoria) {

            const cantidad = tickets.filter(ticket =>
                ticket.nombreCategoria === categoria.nombreCategoria
            ).length;

            contenido += `
                <div class="categoria-linea">

                    <span>
                        ${categoria.nombreCategoria}
                    </span>

                    <strong>
                        ${cantidad}
                    </strong>

                </div>
            `;

        });

        document.getElementById("categorias").innerHTML =
            contenido;

    } catch (error) {

        console.error("Error al actualizar estadísticas:", error);

    }
}


// Ordena los tickets por fecha y muestra únicamente los cinco recientes.
async function actualizarUltimos() {

    try {

        const tickets = await apiGet("/Tickets/todos");

        tickets.sort(function (a, b) {

            return new Date(b.fechaCreacion) -
                new Date(a.fechaCreacion);

        });

        const ultimos = tickets.slice(0, 5);

        let filas = "";

        ultimos.forEach(function (ticket) {

            filas += `
                <tr>

                    <td>
                        ${ticket.codigoSeguimiento}
                    </td>

                    <td>
                        ${ticket.nombreCategoria}
                    </td>

                    <td>
                        ${descripcionCorta(ticket.descripcion)}
                    </td>

                    <td>
                        <span class="${claseEstado(ticket.nombreEstado)}">
                            ${ticket.nombreEstado}
                        </span>
                    </td>

                    <td>
                        ${formatearFecha(ticket.fechaCreacion)}
                    </td>

                </tr>
            `;

        });

        document.getElementById("tabla-ultimos").innerHTML =
            filas;

    } catch (error) {

        console.error("Error al cargar últimos tickets:", error);

    }
}


// Aplica las fechas seleccionadas después de recibir los datos.
function filtrarPorFecha(tickets) {

    return tickets.filter(function (ticket) {

        const fechaTicket =
            ticket.fechaCreacion.substring(0, 10);

        const cumpleDesde =
            fechaDesde.value === "" ||
            fechaTicket >= fechaDesde.value;

        const cumpleHasta =
            fechaHasta.value === "" ||
            fechaTicket <= fechaHasta.value;

        return cumpleDesde && cumpleHasta;

    });

}


// Consulta el servidor y combina categoría, estado y rango de fechas.
async function actualizarTabla() {

    const tabla = document.getElementById("tabla-admin");

    try {

        let endpoint = "/Tickets/filtrar";

        const parametros = [];

        if (filtroEstado.value !== "") {

            parametros.push(
                `idEstado=${filtroEstado.value}`
            );

        }

        if (filtroCategoria.value !== "") {

            parametros.push(
                `idCategoria=${filtroCategoria.value}`
            );

        }

        if (parametros.length > 0) {

            endpoint += "?" + parametros.join("&");

        }

        let tickets = await apiGet(endpoint);

        // Los filtros de fecha se aplican en el navegador.
        tickets = filtrarPorFecha(tickets);

        let filas = "";

        tickets.forEach(function (ticket) {

            filas += `
                <tr>

                    <td>
                        ${ticket.codigoSeguimiento}
                    </td>

                    <td>
                        ${ticket.nombreUsuario}
                    </td>

                    <td>
                        ${ticket.nombreCategoria}
                    </td>

                    <td>
                        ${descripcionCorta(ticket.descripcion)}
                    </td>

                    <td>
                        ${formatearFecha(ticket.fechaCreacion)}
                    </td>

                    <td>
                        <span class="${claseEstado(ticket.nombreEstado)}">
                            ${ticket.nombreEstado}
                        </span>
                    </td>

                    <td>

                        <select
                            class="cambiar-estado"
                            data-id="${ticket.idTicket}">

                            ${estados.map(function (estado) {

                                return `
                                    <option
                                        value="${estado.idEstado}"
                                        ${estado.nombreEstado === ticket.nombreEstado
                                            ? "selected"
                                            : ""}>

                                        ${estado.nombreEstado}

                                    </option>
                                `;

                            }).join("")}

                        </select>

                    </td>

                    <td>
    <button
        class="boton boton-claro eliminar-ticket"
        data-id="${ticket.idTicket}"
        type="button">

        Eliminar

    </button>
</td>

                </tr>
            `;

        });


        tabla.innerHTML = filas;

        document.getElementById("sin-resultados").hidden =
            tickets.length > 0;


        // Cada selector conserva el ID del ticket que está modificando.
        const selectores = document.querySelectorAll(
            ".cambiar-estado"
        );

        

        selectores.forEach(function (selector) {

            selector.addEventListener("change", async function () {

                const idTicket = Number(selector.dataset.id);

                const idEstado = Number(selector.value);

                selector.disabled = true;

                try {

                    await apiPut(
                        `/Tickets/${idTicket}/estado`,
                        {
                            idEstado: idEstado
                        }
                    );

                    alert("Estado del ticket actualizado correctamente.");

                    await cargarTodo();

                } catch (error) {

                    alert(error.message);

                    await actualizarTabla();

                } finally {

                    selector.disabled = false;

                }

            });

        });

    } catch (error) {

        console.error("Error al cargar tickets:", error);

        tabla.innerHTML = `
            <tr>
                <td colspan="8" class="sin-resultados">
                    No se pudieron cargar los tickets.
                </td>
            </tr>
        `;

    }

    // Conecta los botones de eliminación con su confirmación y llamada API.
const botonesEliminar = document.querySelectorAll(
    ".eliminar-ticket"
);

botonesEliminar.forEach(function (boton) {

    boton.addEventListener("click", async function () {

        const idTicket = Number(boton.dataset.id);

        const confirmar = confirm(
            "¿Estás seguro de que deseas eliminar este ticket?"
        );

        if (!confirmar) {
            return;
        }

        boton.disabled = true;

        try {

            await apiDelete(`/Tickets/${idTicket}`);

            alert("Ticket eliminado correctamente.");

            await cargarTodo();

        } catch (error) {

            alert(error.message);

            boton.disabled = false;

        }

    });

});

}


// Reune todas las partes del panel antes de mostrar la información.
async function cargarTodo() {

    await actualizarResumen();

    await actualizarUltimos();

    await actualizarTabla();

}


// Al cambiar un filtro, la tabla vuelve a consultarse automáticamente.
filtroCategoria.addEventListener(
    "change",
    actualizarTabla
);

filtroEstado.addEventListener(
    "change",
    actualizarTabla
);

fechaDesde.addEventListener(
    "change",
    actualizarTabla
);

fechaHasta.addEventListener(
    "change",
    actualizarTabla
);


// Devuelve todos los filtros a su estado inicial.
document.getElementById("limpiar-filtros")
    .addEventListener("click", function () {

        filtroCategoria.value = "";

        filtroEstado.value = "";

        fechaDesde.value = "";

        fechaHasta.value = "";

        actualizarTabla();

    });


// Inicializar panel administrativo
async function inicializarPanel() {

    await cargarCategorias();

    await cargarEstados();

    await cargarTodo();

}

inicializarPanel();