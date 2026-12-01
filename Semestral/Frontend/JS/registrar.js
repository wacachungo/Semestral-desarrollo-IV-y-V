// Solo un usuario con sesión puede crear tickets.
const sesion = verificarRol("usuario");

// Actualiza la cabecera para mostrar quién está registrado.
document.getElementById("nombre-usuario").textContent = sesion.nombre;

document.getElementById("avatar").textContent =
    sesion.nombre.charAt(0).toUpperCase();

// Cerrar sesión
document.getElementById("cerrar-sesion")
    .addEventListener("click", cerrarSesion);


// Obtiene las categorías disponibles y las agrega al selector.
async function cargarCategorias() {

    const selector = document.getElementById("categoria");

    try {

        const categorias = await apiGet("/Categorias");

        selector.innerHTML = `
            <option value="">Seleccione una categoría</option>
        `;

        categorias.forEach(categoria => {

            const opcion = document.createElement("option");

            opcion.value = categoria.idCategoria;
            opcion.textContent = categoria.nombreCategoria;

            selector.appendChild(opcion);

        });

    } catch (error) {

        console.error("Error al cargar categorías:", error);

        selector.innerHTML = `
            <option value="">Error al cargar categorías</option>
        `;
    }
}


// Escucha el envío del formulario para crear el reporte.
const formulario = document.getElementById("form-ticket");

formulario.addEventListener("submit", async function (evento) {

    // El envío se maneja desde JavaScript, sin recargar la página.
    evento.preventDefault();

    const datos = new FormData(formulario);

    const descripcion = datos.get("descripcion").trim();
    const idCategoria = Number(datos.get("categoria"));

    const mensaje = document.getElementById("mensaje-ticket");

    // Validaciones
    if (descripcion === "" || idCategoria <= 0) {

        mensaje.textContent = "Complete todos los campos.";
        mensaje.hidden = false;

        return;
    }

    const boton = formulario.querySelector('button[type="submit"]');

    boton.disabled = true;
    boton.textContent = "Registrando...";

    mensaje.hidden = true;

    try {

            // El usuario, categoría y descripción forman el objeto de registro.
        const nuevoTicket = {
            descripcion: descripcion,
            idUsuario: sesion.idUsuario,
            idCategoria: idCategoria
        };

        // Registrar mediante la API
        const respuesta = await apiPost("/Tickets", nuevoTicket);

        // Limpiar formulario
        formulario.reset();

        // Mostrar confirmación
        mensaje.textContent =
            "Ticket " + respuesta.codigoSeguimiento +
            " creado correctamente.";

        mensaje.hidden = false;

    } catch (error) {

        console.error("Error al registrar ticket:", error);

        mensaje.textContent = error.message;
        mensaje.hidden = false;

    } finally {

        boton.disabled = false;
        boton.textContent = "Enviar reporte";

    }

});
// Inicializar categorías
cargarCategorias();