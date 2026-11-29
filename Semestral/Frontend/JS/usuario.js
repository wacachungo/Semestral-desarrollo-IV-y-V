const sesion =
    verificarRol("usuario");


document
    .getElementById(
        "nombre-usuario"
    )
    .textContent =
    sesion.nombre;


document
    .getElementById(
        "avatar"
    )
    .textContent =
    sesion.nombre
        .charAt(0)
        .toUpperCase();



document
    .getElementById(
        "cerrar-sesion"
    )
    .addEventListener(
        "click",
        cerrarSesion
    );



function misTickets() {

    return obtenerTickets()

        .filter(
            function (ticket) {

                return (
                    ticket.correo ===
                    sesion.correo
                );
            }
        )

        .sort(
            function (a, b) {

                return b.id - a.id;
            }
        );
}



function cargarTickets() {

    const tickets =
        misTickets();


    document
        .getElementById(
            "total"
        )
        .textContent =
        tickets.length;


    document
        .getElementById(
            "pendientes"
        )
        .textContent =

        tickets.filter(
            function (ticket) {

                return (
                    ticket.estado ===
                    "Pendiente"
                );
            }
        ).length;


    document
        .getElementById(
            "progreso"
        )
        .textContent =

        tickets.filter(
            function (ticket) {

                return (
                    ticket.estado ===
                    "En progreso"
                );
            }
        ).length;


    document
        .getElementById(
            "solucionados"
        )
        .textContent =

        tickets.filter(
            function (ticket) {

                return (
                    ticket.estado ===
                    "Solucionado"
                );
            }
        ).length;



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
                        ${descripcionCorta(
                            ticket.descripcion
                        )}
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


    if (filas === "") {

        filas = `

            <tr>

                <td colspan="5"
                    class="sin-resultados">

                    No tienes tickets registrados.

                </td>

            </tr>

        `;
    }


    document
        .getElementById(
            "tabla-usuario"
        )
        .innerHTML =
        filas;
}



cargarTickets();