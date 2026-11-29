using SistemaTicketApi.DTOs.Tickets;

namespace SistemaTicketApi.Negocio
{
    public interface ITicketNegocio
    {
        Task<TicketRespuestaDto> RegistrarAsync(TicketRegistroDto ticket);

        Task<List<TicketRespuestaDto>> ObtenerPorUsuarioAsync(int idUsuario);

        Task<TicketRespuestaDto> ObtenerPorCodigoAsync(string codigo);

        Task<List<TicketAdministradorRespuestaDto>> ObtenerTodosAsync();

        Task<List<TicketAdministradorRespuestaDto>> ObtenerFiltradosAsync(int? idEstado, int? idCategoria);

        Task ActualizarEstadoAsync(int idTicket, TicketActualizarEstadoDto datos);

        Task EliminarAsync(int idTicket);
    }
}