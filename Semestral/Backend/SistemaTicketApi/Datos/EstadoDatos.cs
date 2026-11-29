using Microsoft.EntityFrameworkCore;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public class EstadoDatos : IEstadoDatos
    {
        private readonly TicketsDbContext _contexto;

        public EstadoDatos(TicketsDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<List<Estado>> ObtenerTodosAsync()
        {
            return await _contexto.Estados
                .OrderBy(e => e.NombreEstado)
                .ToListAsync();
        }
    }
}