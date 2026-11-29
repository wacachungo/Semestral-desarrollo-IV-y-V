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



const formulario =
    document.getElementById(
        "form-ticket"
    );



formulario.addEventListener(

    "submit",

    function (evento) {

        evento.preventDefault();


        const datos =
            new FormData(
                formulario
            );


        const tickets =
            obtenerTickets();


        let nuevoId = 1;


        if (tickets.length > 0) {

            nuevoId =
                Math.max(
                    ...tickets.map(
                        function (ticket) {

                            return ticket.id;
                        }
                    )
                ) + 1;
        }


        const ticket = {

            id:
                nuevoId,

            codigo:
                generarCodigo(
                    tickets
                ),

            nombre:
                sesion.nombre,

            correo:
                sesion.correo,

            categoria:
                datos.get(
                    "categoria"
                ),

            descripcion:
                datos
                    .get(
                        "descripcion"
                    )
                    .trim(),

            estado:
                "Pendiente",

            fecha:
                fechaActual()
        };


        tickets.push(ticket);


        guardarTickets(
            tickets
        );


        formulario.reset();


        const mensaje =
            document.getElementById(
                "mensaje-ticket"
            );


        mensaje.textContent =
            "Ticket " +
            ticket.codigo +
            " creado correctamente.";


        mensaje.hidden =
            false;

    }

);