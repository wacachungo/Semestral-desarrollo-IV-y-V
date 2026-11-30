const CLAVE_SESION = "sesion_soporte";


// Guardar sesión
function guardarSesion(sesion) {

    localStorage.setItem(
        CLAVE_SESION,
        JSON.stringify(sesion)
    );
}


// Obtener sesión
function obtenerSesion() {

    const datos = localStorage.getItem(CLAVE_SESION);

    if (!datos) {
        return null;
    }

    return JSON.parse(datos);
}


// Verificar rol
function verificarRol(rol) {

    const sesion = obtenerSesion();

    if (!sesion || sesion.rol !== rol) {

        window.location.href = "login.html";

        return null;
    }

    return sesion;
}


// Cerrar sesión
function cerrarSesion() {

    localStorage.removeItem(CLAVE_SESION);

    window.location.href = "login.html";
}


// Formatear fecha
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


// Obtener clase CSS según estado
function claseEstado(estado) {

    if (estado === "Pendiente") {
        return "estado estado-pendiente";
    }

    if (estado === "En progreso") {
        return "estado estado-progreso";
    }

    return "estado estado-solucionado";
}


// Acortar descripción
function descripcionCorta(texto) {

    if (texto.length <= 45) {
        return texto;
    }

    return texto.substring(0, 45) + "...";
}