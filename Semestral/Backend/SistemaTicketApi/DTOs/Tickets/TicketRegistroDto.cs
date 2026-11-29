namespace SistemaTicketApi.DTOs.Tickets
{
    public class TicketRegistroDto
    {
        public string Descripcion { get; set; } = null!;
        public int IdUsuario { get; set; }
        public int IdCategoria { get; set; }
    }
}