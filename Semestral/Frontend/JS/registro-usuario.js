// Referencias usadas para leer el formulario y mostrar el resultado.
const formulario = document.getElementById("form-registro");
const mensaje = document.getElementById("mensaje-registro");

// El registro comienza al enviar el formulario.
formulario.addEventListener("submit", async function (evento) {

    // Impide el envío normal del navegador.
    evento.preventDefault();

    const datos = new FormData(formulario);

    const nombre = datos.get("nombre").trim();
    const correo = datos.get("correo").trim().toLowerCase();
    const telefono = datos.get("telefono").trim();
    const password = datos.get("password");

    // Comprueba que ningún dato obligatorio quede vacío.
    if (nombre === "" || correo === "" || telefono === "" || password === "") {
        mensaje.textContent = "Complete todos los campos.";
        mensaje.hidden = false;
        return;
    }

    const boton = formulario.querySelector('button[type="submit"]');

    boton.disabled = true;
    boton.textContent = "Registrando...";
    mensaje.hidden = true;

    try {

        const respuesta = await apiPost("/Usuarios/registrar", {
            nombre: nombre,
            correo: correo,
            telefono: telefono,
            password: password
        });

        mensaje.textContent = "Cuenta creada correctamente. Ahora puedes iniciar sesión.";
        mensaje.classList.remove("mensaje-error");
        mensaje.hidden = false;

        formulario.reset();

        setTimeout(function () {
            window.location.href = "login.html";
        }, 2000);

    } catch (error) {

        mensaje.textContent = error.message;
        mensaje.classList.add("mensaje-error");
        mensaje.hidden = false;

    } finally {

        boton.disabled = false;
        boton.textContent = "Registrarme";

    }

});