// Protege el panel y obtiene los datos de la sesión del usuario.
const sesion = verificarRol("usuario");

// Coloca el nombre y la inicial en la cabecera visual.
document.getElementById("nombre-usuario").textContent =
    sesion.nombre;

document.getElementById("avatar").textContent =
    sesion.nombre.charAt(0).toUpperCase();

// Conecta el botón de salida con la función compartida.
document.getElementById("cerrar-sesion")
    .addEventListener("click", cerrarSesion);


// Solicita al servidor únicamente los tickets asociados a este usuario.
async function cargarTickets() {

    const tabla = document.getElementById("tabla-usuario");

    try {

        const tickets = await apiGet(
            `/Tickets/usuario/${sesion.idUsuario}`
        );

        // Cuenta los tickets según su estado y actualiza las tarjetas.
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


        // Cada ticket se convierte en una fila HTML dentro de la tabla.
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