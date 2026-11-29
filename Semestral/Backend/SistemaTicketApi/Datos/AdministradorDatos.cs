using Microsoft.EntityFrameworkCore;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public class AdministradorDatos : IAdministradorDatos
    {
        private readonly TicketsDbContext _contexto;

        public AdministradorDatos(TicketsDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<bool> ExisteCorreoAsync(string correo)
        {
            return await _contexto.Administradores
                .AnyAsync(a => a.Correo == correo);
        }

        public async Task<Administradore> RegistrarAsync(Administradore administrador)
        {
            _contexto.Administradores.Add(administrador);

            await _contexto.SaveChangesAsync();

            return administrador;
        }

        public async Task<Administradore?> ObtenerPorCorreoAsync(string correo)
        {
            return await _contexto.Administradores
                .FirstOrDefaultAsync(a => a.Correo == correo);
        }
    }
}