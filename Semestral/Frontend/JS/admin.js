const sesion =
    verificarRol("admin");


document
    .getElementById(
        "nombre-admin"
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



const filtroCategoria =
    document.getElementById(
        "filtro-categoria"
    );


const filtroEstado =
    document.getElementById(
        "filtro-estado"
    );


const fechaDesde =
    document.getElementById(
        "fecha-desde"
    );


const fechaHasta =
    document.getElementById(
        "fecha-hasta"
    );



function actualizarResumen() {

    const tickets =
        obtenerTickets();


    document
        .getElementById(
            "admin-total"
        )
        .textContent =
        tickets.length;


    document
        .getElementById(
            "admin-pendientes"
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
            "admin-progreso"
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
            "admin-solucionados"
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


    const categorias = [

        "Informática",

        "Plomería",

        "Electricidad",

        "Mantenimiento",

        "Otros"
    ];


    let contenido = "";


    categorias.forEach(

        function (categoria) {

            const cantidad =
                tickets.filter(

                    function (ticket) {

                        return (
                            ticket.categoria ===
                            categoria
                        );
                    }

                ).length;


            contenido += `

                <div class="categoria-linea">

                    <span>
                        ${categoria}
                    </span>

                    <strong>
                        ${cantidad}
                    </strong>

                </div>

            `;
        }

    );


    document
        .getElementById(
            "categorias"
        )
        .innerHTML =
        contenido;
}



function actualizarUltimos() {

    const tickets =
        obtenerTickets()
            .sort(
                function (a, b) {

                    return b.id - a.id;
                }
            )
            .slice(
                0,
                5
            );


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
            "tabla-ultimos"
        )
        .innerHTML =
        filas;
}



function ticketsFiltrados() {

    return obtenerTickets()

        .filter(

            function (ticket) {

                return (
                    filtroCategoria.value === ""
                    ||
                    ticket.categoria ===
                    filtroCategoria.value
                );
            }

        )

        .filter(

            function (ticket) {

                return (
                    filtroEstado.value === ""
                    ||
                    ticket.estado ===
                    filtroEstado.value
                );
            }

        )

        .filter(

            function (ticket) {

                return (
                    fechaDesde.value === ""
                    ||
                    ticket.fecha >=
                    fechaDesde.value
                );
            }

        )

        .filter(

            function (ticket) {

                return (
                    fechaHasta.value === ""
                    ||
                    ticket.fecha <=
                    fechaHasta.value
                );
            }

        );
}



function actualizarTabla() {

    const tickets =
        ticketsFiltrados();


    let filas = "";


    tickets.forEach(

        function (ticket) {

            filas += `

                <tr>

                    <td>
                        ${ticket.codigo}
                    </td>

                    <td>
                        ${ticket.nombre}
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
                        ${formatearFecha(
                            ticket.fecha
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

                        <select
                            class="cambiar-estado"
                            data-id="${ticket.id}">


                            <option
                                ${ticket.estado ===
                                "Pendiente"
                                ? "selected"
                                : ""}>

                                Pendiente

                            </option>


                            <option
                                ${ticket.estado ===
                                "En progreso"
                                ? "selected"
                                : ""}>

                                En progreso

                            </option>


                            <option
                                ${ticket.estado ===
                                "Solucionado"
                                ? "selected"
                                : ""}>

                                Solucionado

                            </option>


                        </select>

                    </td>

                </tr>

            `;
        }

    );


    document
        .getElementById(
            "tabla-admin"
        )
        .innerHTML =
        filas;


    document
        .getElementById(
            "sin-resultados"
        )
        .hidden =
        tickets.length > 0;


    const selectores =
        document.querySelectorAll(
            ".cambiar-estado"
        );


    selectores.forEach(

        function (selector) {

            selector.addEventListener(

                "change",

                function () {

                    const id =
                        Number(
                            selector.dataset.id
                        );


                    const tickets =
                        obtenerTickets();


                    const ticket =
                        tickets.find(

                            function (ticket) {

                                return (
                                    ticket.id === id
                                );
                            }

                        );


                    ticket.estado =
                        selector.value;


                    guardarTickets(
                        tickets
                    );


                    cargarTodo();

                }

            );
        }

    );
}



function cargarTodo() {

    actualizarResumen();

    actualizarUltimos();

    actualizarTabla();
}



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



document
    .getElementById(
        "limpiar-filtros"
    )
    .addEventListener(

        "click",

        function () {

            filtroCategoria.value =
                "";

            filtroEstado.value =
                "";

            fechaDesde.value =
                "";

            fechaHasta.value =
                "";


            actualizarTabla();

        }

    );



cargarTodo();