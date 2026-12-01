// Referencias a los elementos usados por el proceso de acceso.
const formulario = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje-login");

// Se ejecuta solo cuando el usuario presiona el botón de ingresar.
formulario.addEventListener("submit", async function (evento) {

    // Evita que el navegador recargue la página al enviar el formulario.
    evento.preventDefault();

    // FormData permite obtener los valores escritos en los campos.
    const datos = new FormData(formulario);

    const correo = datos.get("correo").trim().toLowerCase();
    const password = datos.get("clave");
    const rol = datos.get("rol");

    // Antes de llamar a la API se valida que los datos esenciales existan.
    if (correo === "" || password === "") {

        mensaje.textContent = "Complete todos los campos.";
        mensaje.hidden = false;

        return;
    }

    // Desactivar botón mientras se procesa el login
    const boton = formulario.querySelector('button[type="submit"]');

    boton.disabled = true;
    boton.textContent = "Ingresando...";

    mensaje.hidden = true;

    try {

        let respuesta;

        // Iniciar sesión como usuario
        if (rol === "usuario") {

            respuesta = await apiPost("/Usuarios/login", {
                correo: correo,
                password: password
            });

            const sesion = {
                idUsuario: respuesta.idUsuario,
                nombre: respuesta.nombre,
                correo: respuesta.correo,
                telefono: respuesta.telefono,
                rol: "usuario"
            };

            guardarSesion(sesion);

            window.location.href = "usuario.html";

        }

        // Iniciar sesión como administrador
        else {

            respuesta = await apiPost("/Administradores/login", {
                correo: correo,
                password: password
            });

            const sesion = {
                idAdministrador: respuesta.idAdministrador,
                nombre: respuesta.nombre,
                correo: respuesta.correo,
                rol: "admin"
            };

            guardarSesion(sesion);

            window.location.href = "admin.html";
        }

    } catch (error) {

        mensaje.textContent = error.message;
        mensaje.hidden = false;

    } finally {

        boton.disabled = false;
        boton.textContent = "Ingresar";

    }

});