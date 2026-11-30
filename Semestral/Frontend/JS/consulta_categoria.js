const sesion =
    verificarRol("usuario");

document.getElementById(
    "nombre-usuario"
).textContent =
    sesion.nombre;

document.getElementById(
    "cerrar-sesion"
).addEventListener(
    "click",
    cerrarSesion
);

function obtenerMisTickets() {

    return obtenerTickets().filter(

        function (ticket) {

            return (
                ticket.correo ===
                sesion.correo
            );
        }

    );
}

document.getElementById(
    "form-categoria"
).addEventListener(

    "submit",

    function (evento) {

        evento.preventDefault();


        const categoria =
            document.getElementById(
                "categoria-consulta"
            ).value;


        const tickets =
            obtenerMisTickets().filter(

                function (ticket) {

                    return (
                        ticket.categoria ===
                        categoria
                    );
                }

            );


        mostrarResultados(
            tickets
        );
    }

);

function mostrarResultados(tickets) {

    let filas = "";


    tickets.forEach(

        function (ticket) {

            filas += `

                <tr>

                    <td>
                        ${ticket.codigo}
                    </td>

                    <td>
                        ${ticket.categoria}
                    </td>

                    <td>
                        ${ticket.descripcion}
                    </td>

                    <td>

                        <span class="${claseEstado(
                            ticket.estado
                        )}">

                            ${ticket.estado}

                        </span>

                    </td>

                    <td>
                        ${formatearFecha(
                            ticket.fecha
                        )}
                    </td>

                </tr>

            `;
        }

    );

    document.getElementById(
        "tabla-categoria"
    ).innerHTML =
        filas;


    const mensaje =
        document.getElementById(
            "mensaje-categoria"
        );


    if (tickets.length === 0) {

        mensaje.textContent =
            "No existen tickets en esta categoría.";

        mensaje.hidden =
            false;

    } else {

        mensaje.hidden =
            true;
    }
}