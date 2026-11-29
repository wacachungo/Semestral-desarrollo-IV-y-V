namespace SistemaTicketApi.DTOs.Tickets
{
    public class TicketAdministradorRespuestaDto
    {
        public int IdTicket { get; set; }
        public string CodigoSeguimiento { get; set; } = null!;
        public string Descripcion { get; set; } = null!;
        public DateTime FechaCreacion { get; set; }

        public string NombreUsuario { get; set; } = null!;
        public string CorreoUsuario { get; set; } = null!;
        public string TelefonoUsuario { get; set; } = null!;

        public string NombreCategoria { get; set; } = null!;
        public string NombreEstado { get; set; } = null!;

        public string? NombreAdministrador { get; set; }
    }
}