// Protege esta vista y obtiene los datos del usuario actual.
const sesion = verificarRol("usuario");

// Muestra el nombre y la inicial en la barra superior.
document.getElementById("nombre-usuario").textContent = sesion.nombre;

document.getElementById("avatar").textContent =
    sesion.nombre.charAt(0).toUpperCase();

// Cerrar sesión
document.getElementById("cerrar-sesion")
    .addEventListener("click", cerrarSesion);


// Llena la tabla inferior con los tickets más recientes del usuario.
async function cargarRecientes() {
    const tabla = document.getElementById("tabla-recientes");

    try {
        const tickets = await apiGet(
            `/Tickets/usuario/${sesion.idUsuario}`
        );

        let filas = "";

        tickets.forEach(function (ticket) {
            filas += `
                <tr>
                    <td>${ticket.codigoSeguimiento}</td>
                    <td>${ticket.nombreCategoria}</td>
                    <td>${descripcionCorta(ticket.descripcion)}</td>
                    <td>
                        <span class="${claseEstado(ticket.nombreEstado)}">
                            ${ticket.nombreEstado}
                        </span>
                    </td>
                    <td>${formatearFecha(ticket.fechaCreacion)}</td>
                </tr>
            `;
        });

        tabla.innerHTML = filas;

    } catch (error) {
        console.error("Error al cargar tickets:", error);
        tabla.innerHTML = `
            <tr>
                <td colspan="5">No se pudieron cargar los tickets.</td>
            </tr>
        `;
    }
}


// Busca un ticket específico cuando se envía el código de seguimiento.
document.getElementById("form-consulta")
    .addEventListener("submit", async function (evento) {

        evento.preventDefault();

        const codigo = document.getElementById("codigo-consulta")
            .value.trim().toUpperCase();

        const resultado = document.getElementById("resultado-consulta");
        const mensaje = document.getElementById("mensaje-consulta");

        if (codigo === "") {
            mensaje.textContent = "Ingrese un código de seguimiento.";
            mensaje.hidden = false;
            resultado.hidden = true;
            return;
        }

        mensaje.hidden = true;
        resultado.hidden = true;

        try {
            const ticket = await apiGet(
                `/Tickets/seguimiento/${encodeURIComponent(codigo)}`
            );

            // Mostrar información del ticket
            document.getElementById("r-codigo").textContent =
                ticket.codigoSeguimiento;

            document.getElementById("r-categoria").textContent =
                ticket.nombreCategoria;

            document.getElementById("r-fecha").textContent =
                formatearFecha(ticket.fechaCreacion);

            document.getElementById("r-descripcion").textContent =
                ticket.descripcion;

            const estado = document.getElementById("r-estado");

            estado.textContent = ticket.nombreEstado;
            estado.className = claseEstado(ticket.nombreEstado);

            resultado.hidden = false;

        } catch (error) {
            mensaje.textContent = error.message ||
                "No se encontró ese ticket.";

            mensaje.hidden = false;
        }
    });


// Inicializar la página
cargarRecientes();