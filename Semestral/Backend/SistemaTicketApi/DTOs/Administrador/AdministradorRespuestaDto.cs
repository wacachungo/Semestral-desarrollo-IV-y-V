namespace SistemaTicketApi.DTOs.Administradores
{
    public class AdministradorRespuestaDto
    {
        public int IdAdministrador { get; set; }
        public string Nombre { get; set; } = null!;
        public string Correo { get; set; } = null!;
    }
}