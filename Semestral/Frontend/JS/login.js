const formulario =
    document.getElementById(
        "form-login"
    );


const mensaje =
    document.getElementById(
        "mensaje-login"
    );



formulario.addEventListener(

    "submit",

    function (evento) {

        evento.preventDefault();


        const datos =
            new FormData(
                formulario
            );


        const nombre =
            datos.get("nombre").trim();


        const correo =
            datos
                .get("correo")
                .trim()
                .toLowerCase();


        const rol =
            datos.get("rol");


        if (
            nombre === "" ||
            correo === ""
        ) {

            mensaje.textContent =
                "Complete los campos.";

            mensaje.hidden =
                false;

            return;
        }


        const sesion = {

            nombre: nombre,

            correo: correo,

            rol: rol
        };


        guardarSesion(sesion);


        if (rol === "admin") {

            window.location.href =
                "admin.html";

        }
        else {

            window.location.href =
                "usuario.html";
        }

    }

);