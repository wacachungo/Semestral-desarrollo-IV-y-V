// Base común: todas las llamadas terminan apuntando a este servidor.
const API_BASE_URL = "https://localhost:7077/api";

// Esta función centraliza fetch y evita repetir configuración en cada petición.
async function apiRequest(endpoint, options = {}) {

    // Se combina el método enviado con el formato JSON de las solicitudes.
    const configuracion = {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    };

    try {

        const respuesta = await fetch(`${API_BASE_URL}${endpoint}`, configuracion);

        // Si la respuesta es 204, no hay contenido que procesar
        if (respuesta.status === 204) {
            return null;
        }

        // Procesar respuesta JSON
        const datos = await respuesta.json();

        // Comprobar errores HTTP
        if (!respuesta.ok) {

            const mensaje = datos.mensaje ||
                            datos.message ||
                            datos.title ||
                            "Ocurrió un error al comunicarse con el servidor.";

            throw new Error(mensaje);
        }

        return datos;

    } catch (error) {

        console.error("Error en la petición API:", error);

        throw error;
    }
}

// Consultar información
async function apiGet(endpoint) {

    return await apiRequest(endpoint, {
        method: "GET"
    });
}

// Registrar información
async function apiPost(endpoint, datos) {

    return await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(datos)
    });
}

// Actualizar información
async function apiPut(endpoint, datos) {

    return await apiRequest(endpoint, {
        method: "PUT",
        body: JSON.stringify(datos)
    });
}

// Eliminar información
async function apiDelete(endpoint) {

    return await apiRequest(endpoint, {
        method: "DELETE"
    });
}