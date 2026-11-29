namespace SistemaTicketApi.DTOs.Tickets
{
    public class TicketRespuestaDto
    {
        public int IdTicket { get; set; }
        public string CodigoSeguimiento { get; set; } = null!;
        public string Descripcion { get; set; } = null!;
        public DateTime FechaCreacion { get; set; }
        public string NombreCategoria { get; set; } = null!;
        public string NombreEstado { get; set; } = null!;
    }
}