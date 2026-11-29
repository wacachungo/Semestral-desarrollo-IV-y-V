using Microsoft.EntityFrameworkCore;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public class TicketDatos : ITicketDatos
    {
        private readonly TicketsDbContext _contexto;

        public TicketDatos(TicketsDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<bool> ExisteUsuarioAsync(int idUsuario)
        {
            return await _contexto.Usuarios
                .AnyAsync(u => u.IdUsuario == idUsuario);
        }

        public async Task<bool> ExisteCategoriaAsync(int idCategoria)
        {
            return await _contexto.Categorias
                .AnyAsync(c => c.IdCategoria == idCategoria);
        }

        public async Task<Estado?> ObtenerEstadoPendienteAsync()
        {
            return await _contexto.Estados
                .FirstOrDefaultAsync(e => e.NombreEstado == "Pendiente");
        }

        public async Task<Ticket> RegistrarAsync(Ticket ticket)
        {
            _contexto.Tickets.Add(ticket);

            await _contexto.SaveChangesAsync();

            return ticket;
        }

        public async Task<Categoria?> ObtenerCategoriaAsync(int idCategoria)
        {
            return await _contexto.Categorias
                .FirstOrDefaultAsync(c => c.IdCategoria == idCategoria);
        }

        public async Task<List<Ticket>> ObtenerPorUsuarioAsync(int idUsuario)
        {
            return await _contexto.Tickets
                .Include(t => t.IdCategoriaNavigation)
                .Include(t => t.IdEstadoNavigation)
                .Where(t => t.IdUsuario == idUsuario)
                .OrderByDescending(t => t.FechaCreacion)
                .ToListAsync();
        }

        public async Task<Ticket?> ObtenerPorCodigoAsync(string codigo)
        {
            return await _contexto.Tickets
                .Include(t => t.IdCategoriaNavigation)
                .Include(t => t.IdEstadoNavigation)
                .FirstOrDefaultAsync(t => t.CodigoSeguimiento == codigo);
        }

        public async Task<List<Ticket>> ObtenerTodosAsync()
        {
            return await _contexto.Tickets
                .Include(t => t.IdUsuarioNavigation)
                .Include(t => t.IdCategoriaNavigation)
                .Include(t => t.IdEstadoNavigation)
                .Include(t => t.IdAdministradorNavigation)
                .OrderByDescending(t => t.FechaCreacion)
                .ToListAsync();
        }
        public async Task<List<Ticket>> ObtenerFiltradosAsync(int? idEstado, int? idCategoria)
        {
            var consulta = _contexto.Tickets
                .Include(t => t.IdUsuarioNavigation)
                .Include(t => t.IdCategoriaNavigation)
                .Include(t => t.IdEstadoNavigation)
                .Include(t => t.IdAdministradorNavigation)
                .AsQueryable();

            if (idEstado.HasValue)
            {
                consulta = consulta.Where(t => t.IdEstado == idEstado.Value);
            }

            if (idCategoria.HasValue)
            {
                consulta = consulta.Where(t => t.IdCategoria == idCategoria.Value);
            }

            return await consulta
                .OrderByDescending(t => t.FechaCreacion)
                .ToListAsync();
        }
        public async Task<Ticket?> ObtenerPorIdAsync(int idTicket)
        {
            return await _contexto.Tickets
                .FirstOrDefaultAsync(t => t.IdTicket == idTicket);
        }

        public async Task ActualizarEstadoAsync(Ticket ticket)
        {
            _contexto.Tickets.Update(ticket);
            await _contexto.SaveChangesAsync();
        }
        public async Task<Estado?> ObtenerEstadoPorIdAsync(int idEstado)
        {
            return await _contexto.Estados
                .FirstOrDefaultAsync(e => e.IdEstado == idEstado);
        }
        public async Task EliminarAsync(Ticket ticket)
        {
            _contexto.Tickets.Remove(ticket);
            await _contexto.SaveChangesAsync();
        }
    }



}