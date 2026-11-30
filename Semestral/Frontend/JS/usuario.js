// Verificar sesión
const sesion = verificarRol("usuario");

// Mostrar información del usuario
document.getElementById("nombre-usuario").textContent =
    sesion.nombre;

document.getElementById("avatar").textContent =
    sesion.nombre.charAt(0).toUpperCase();

// Cerrar sesión
document.getElementById("cerrar-sesion")
    .addEventListener("click", cerrarSesion);


// Cargar tickets desde la API
async function cargarTickets() {

    const tabla = document.getElementById("tabla-usuario");

    try {

        const tickets = await apiGet(
            `/Tickets/usuario/${sesion.idUsuario}`
        );

        // Actualizar estadísticas
        document.getElementById("total").textContent =
            tickets.length;

        document.getElementById("pendientes").textContent =
            tickets.filter(ticket =>
                ticket.nombreEstado === "Pendiente"
            ).length;

        document.getElementById("progreso").textContent =
            tickets.filter(ticket =>
                ticket.nombreEstado === "En progreso"
            ).length;

        document.getElementById("solucionados").textContent =
            tickets.filter(ticket =>
                ticket.nombreEstado === "Solucionado"
            ).length;


        // Construir tabla
        let filas = "";

        tickets.forEach(function (ticket) {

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


        // Si no existen tickets
        if (filas === "") {

            filas = `
                <tr>
                    <td colspan="5" class="sin-resultados">
                        No tienes tickets registrados.
                    </td>
                </tr>
            `;
        }

        tabla.innerHTML = filas;

    } catch (error) {

        console.error("Error al cargar los tickets:", error);

        tabla.innerHTML = `
            <tr>
                <td colspan="5" class="sin-resultados">
                    No se pudieron cargar tus tickets.
                </td>
            </tr>
        `;

    }
}


// Inicializar panel
cargarTickets();