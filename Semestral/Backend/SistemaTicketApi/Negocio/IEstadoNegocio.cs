using SistemaTicketApi.DTOs.Estados;

namespace SistemaTicketApi.Negocio
{
    public interface IEstadoNegocio
    {
        Task<List<EstadoRespuestaDto>> ObtenerTodosAsync();
    }
}