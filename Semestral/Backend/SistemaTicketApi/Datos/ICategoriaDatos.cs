using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public interface ICategoriaDatos
    {
        Task<List<Categoria>> ObtenerTodasAsync();
    }
}
