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



function cargarRecientes() {

    const tickets =
        misTickets();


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


    document
        .getElementById(
            "tabla-recientes"
        )
        .innerHTML =
        filas;
}



document
    .getElementById(
        "form-consulta"
    )
    .addEventListener(

        "submit",

        function (evento) {

            evento.preventDefault();


            const codigo =
                document
                    .getElementById(
                        "codigo-consulta"
                    )
                    .value
                    .trim()
                    .toUpperCase();


            const ticket =
                misTickets()
                    .find(

                        function (ticket) {

                            return (
                                ticket.codigo
                                    .toUpperCase()
                                ===
                                codigo
                            );
                        }

                    );


            const resultado =
                document.getElementById(
                    "resultado-consulta"
                );


            const mensaje =
                document.getElementById(
                    "mensaje-consulta"
                );


            if (!ticket) {

                resultado.hidden =
                    true;


                mensaje.textContent =
                    "No se encontró ese ticket.";


                mensaje.hidden =
                    false;


                return;
            }


            mensaje.hidden =
                true;


            document
                .getElementById(
                    "r-codigo"
                )
                .textContent =
                ticket.codigo;


            document
                .getElementById(
                    "r-categoria"
                )
                .textContent =
                ticket.categoria;


            document
                .getElementById(
                    "r-fecha"
                )
                .textContent =
                formatearFecha(
                    ticket.fecha
                );


            document
                .getElementById(
                    "r-descripcion"
                )
                .textContent =
                ticket.descripcion;


            const estado =
                document.getElementById(
                    "r-estado"
                );


            estado.textContent =
                ticket.estado;


            estado.className =
                claseEstado(
                    ticket.estado
                );


            resultado.hidden =
                false;

        }

    );



cargarRecientes();