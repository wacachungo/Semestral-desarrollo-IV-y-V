namespace SistemaTicketApi.DTOs.Administradores
{
    public class AdministradorRegistroDto
    {
        public string Nombre { get; set; } = null!;
        public string Correo { get; set; } = null!;
        public string Password { get; set; } = null!;
    }
}