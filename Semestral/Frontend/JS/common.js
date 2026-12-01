// Nombre usado por todo el front end para guardar la sesión actual.
const CLAVE_SESION = "sesion_soporte";


// Convierte los datos del usuario a texto y los guarda en el navegador.
function guardarSesion(sesion) {

    localStorage.setItem(
        CLAVE_SESION,
        JSON.stringify(sesion)
    );
}


// Recupera la sesión; si no existe, devuelve null para no continuar.
function obtenerSesion() {

    const datos = localStorage.getItem(CLAVE_SESION);

    if (!datos) {
        return null;
    }

    return JSON.parse(datos);
}


// Protege las páginas privadas comprobando que exista el rol correcto.
function verificarRol(rol) {

    const sesion = obtenerSesion();

    if (!sesion || sesion.rol !== rol) {

        window.location.href = "login.html";

        return null;
    }

    return sesion;
}


// Elimina la sesión y devuelve al usuario a la pantalla de login.
function cerrarSesion() {

    localStorage.removeItem(CLAVE_SESION);

    window.location.href = "login.html";
}


// Convierte una fecha ISO larga al formato día/mes/año.
function formatearFecha(fecha) {

    if (!fecha) {
        return "";
    }

    const fechaSimple = fecha.substring(0, 10);

    const partes = fechaSimple.split("-");

    if (partes.length !== 3) {
        return "Fecha no válida";
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}


// Escoge el color del estado para mostrarlo con una clase CSS.
function claseEstado(estado) {

    if (estado === "Pendiente") {
        return "estado estado-pendiente";
    }

    if (estado === "En progreso") {
        return "estado estado-progreso";
    }

    return "estado estado-solucionado";
}


// Limita textos largos para que las tablas no ocupen demasiado espacio.
function descripcionCorta(texto) {

    if (texto.length <= 45) {
        return texto;
    }

    return texto.substring(0, 45) + "...";
}