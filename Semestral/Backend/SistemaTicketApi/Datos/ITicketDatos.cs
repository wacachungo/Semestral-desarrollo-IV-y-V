using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public interface ITicketDatos
    {
        Task<bool> ExisteUsuarioAsync(int idUsuario);

        Task<bool> ExisteCategoriaAsync(int idCategoria);

        Task<Estado?> ObtenerEstadoPendienteAsync();

        Task<Ticket> RegistrarAsync(Ticket ticket);

        Task<Categoria?> ObtenerCategoriaAsync(int idCategoria);

        Task<List<Ticket>> ObtenerPorUsuarioAsync(int idUsuario);

        Task<Ticket?> ObtenerPorCodigoAsync(string codigo);

        Task<List<Ticket>> ObtenerTodosAsync();

        Task<List<Ticket>> ObtenerFiltradosAsync(int? idEstado, int? idCategoria);

        Task<Ticket?> ObtenerPorIdAsync(int idTicket);

        Task ActualizarEstadoAsync(Ticket ticket);

        Task<Estado?> ObtenerEstadoPorIdAsync(int idEstado);

        Task EliminarAsync(Ticket ticket);
    }
}