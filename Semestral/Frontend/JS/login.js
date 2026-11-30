const formulario = document.getElementById("form-login");
const mensaje = document.getElementById("mensaje-login");

formulario.addEventListener("submit", async function (evento) {

    evento.preventDefault();

    const datos = new FormData(formulario);

    const correo = datos.get("correo").trim().toLowerCase();
    const password = datos.get("clave");
    const rol = datos.get("rol");

    // Validar campos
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