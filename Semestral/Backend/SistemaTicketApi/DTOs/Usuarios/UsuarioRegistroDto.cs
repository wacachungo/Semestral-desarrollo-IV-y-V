namespace SistemaTicketApi.DTOs.Usuarios
{
    public class UsuarioRegistroDto
    {
        public string Nombre { get; set; } = null!;

        public string Correo { get; set; } = null!;

        public string Telefono { get; set; } = null!;

        public string Password { get; set; } = null!;
    }
}