const CLAVE_TICKETS =
    "tickets_soporte";


const CLAVE_SESION =
    "sesion_soporte";



function obtenerTickets() {

    const datos =
        localStorage.getItem(
            CLAVE_TICKETS
        );


    if (datos) {

        return JSON.parse(datos);
    }


    const tickets = [

        {
            id: 1,

            codigo:
                "TKT-2026-001",

            nombre:
                "Carlos Pérez",

            correo:
                "carlos@correo.com",

            categoria:
                "Informática",

            descripcion:
                "Error al iniciar sesión",

            estado:
                "Pendiente",

            fecha:
                "2026-11-15"
        },


        {
            id: 2,

            codigo:
                "TKT-2026-002",

            nombre:
                "Carlos Pérez",

            correo:
                "carlos@correo.com",

            categoria:
                "Mantenimiento",

            descripcion:
                "Problema con aire acondicionado",

            estado:
                "En progreso",

            fecha:
                "2026-11-16"
        },


        {
            id: 3,

            codigo:
                "TKT-2026-003",

            nombre:
                "Carlos Pérez",

            correo:
                "carlos@correo.com",

            categoria:
                "Electricidad",

            descripcion:
                "Luminaria no funciona",

            estado:
                "Solucionado",

            fecha:
                "2026-11-17"
        }

    ];


    guardarTickets(tickets);


    return tickets;
}



function guardarTickets(tickets) {

    localStorage.setItem(

        CLAVE_TICKETS,

        JSON.stringify(tickets)

    );
}



function guardarSesion(sesion) {

    localStorage.setItem(

        CLAVE_SESION,

        JSON.stringify(sesion)

    );
}



function obtenerSesion() {

    const datos =
        localStorage.getItem(
            CLAVE_SESION
        );


    if (!datos) {

        return null;
    }


    return JSON.parse(datos);
}



function verificarRol(rol) {

    const sesion =
        obtenerSesion();


    if (
        !sesion ||
        sesion.rol !== rol
    ) {

        window.location.href =
            "login.html";

        return null;
    }


    return sesion;
}



function cerrarSesion() {

    localStorage.removeItem(
        CLAVE_SESION
    );


    window.location.href =
        "login.html";
}



function generarCodigo(tickets) {

    let numero = 1;


    if (tickets.length > 0) {

        numero =
            Math.max(
                ...tickets.map(
                    function (ticket) {

                        return ticket.id;
                    }
                )
            ) + 1;
    }


    return (
        "TKT-2026-" +
        String(numero).padStart(
            3,
            "0"
        )
    );
}



function fechaActual() {

    const fecha =
        new Date();


    const año =
        fecha.getFullYear();


    const mes =
        String(
            fecha.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const dia =
        String(
            fecha.getDate()
        ).padStart(
            2,
            "0"
        );


    return (
        año +
        "-" +
        mes +
        "-" +
        dia
    );
}



function formatearFecha(fecha) {

    const partes =
        fecha.split("-");


    return (
        partes[2] +
        "/" +
        partes[1] +
        "/" +
        partes[0]
    );
}



function claseEstado(estado) {

    if (estado === "Pendiente") {

        return "estado estado-pendiente";
    }


    if (estado === "En progreso") {

        return "estado estado-progreso";
    }


    return "estado estado-solucionado";
}



function descripcionCorta(texto) {

    if (texto.length <= 45) {

        return texto;
    }


    return (
        texto.substring(
            0,
            45
        ) +
        "..."
    );
}