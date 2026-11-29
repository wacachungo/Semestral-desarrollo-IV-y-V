using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public interface IUsuarioDatos
    {
        Task<bool> ExisteCorreoAsync(string correo);

        Task<Usuario> RegistrarAsync(Usuario usuario);

        Task<Usuario?> ObtenerPorCorreoAsync(string correo);
    }
}