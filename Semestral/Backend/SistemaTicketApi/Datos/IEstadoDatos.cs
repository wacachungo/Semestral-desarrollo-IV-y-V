using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public interface IEstadoDatos
    {
        Task<List<Estado>> ObtenerTodosAsync();
    }
}