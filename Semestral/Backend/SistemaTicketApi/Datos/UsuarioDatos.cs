using Microsoft.EntityFrameworkCore;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public class UsuarioDatos : IUsuarioDatos
    {
        private readonly TicketsDbContext _contexto;

        public UsuarioDatos(TicketsDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<bool> ExisteCorreoAsync(string correo)
        {
            return await _contexto.Usuarios
                .AnyAsync(u => u.Correo == correo);
        }

        public async Task<Usuario> RegistrarAsync(Usuario usuario)
        {
            _contexto.Usuarios.Add(usuario);

            await _contexto.SaveChangesAsync();

            return usuario;
        }

        public async Task<Usuario?> ObtenerPorCorreoAsync(string correo)
        {
            return await _contexto.Usuarios
                .FirstOrDefaultAsync(u => u.Correo == correo);
        }
    }
}