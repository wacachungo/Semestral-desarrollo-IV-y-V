using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public interface IAdministradorDatos
    {
        Task<bool> ExisteCorreoAsync(string correo);

        Task<Administradore> RegistrarAsync(Administradore administrador);

        Task<Administradore?> ObtenerPorCorreoAsync(string correo);
    }
}