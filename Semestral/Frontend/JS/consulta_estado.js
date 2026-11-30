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
    "form-estado"
).addEventListener(

    "submit",

    function (evento) {

        evento.preventDefault();


        const estado =
            document.getElementById(
                "estado-consulta"
            ).value;


        const tickets =
            obtenerMisTickets().filter(

                function (ticket) {

                    return (
                        ticket.estado ===
                        estado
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
        "tabla-estado"
    ).innerHTML =
        filas;


    const mensaje =
        document.getElementById(
            "mensaje-estado"
        );


    if (tickets.length === 0) {

        mensaje.textContent =
            "No existen tickets con este estado.";

        mensaje.hidden =
            false;

    } else {

        mensaje.hidden =
            true;
    }
}