using Microsoft.EntityFrameworkCore;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public class CategoriaDatos : ICategoriaDatos
    {
        private readonly TicketsDbContext _contexto;

        public CategoriaDatos(TicketsDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<List<Categoria>> ObtenerTodasAsync()
        {
            return await _contexto.Categorias
                .OrderBy(c => c.NombreCategoria)
                .ToListAsync();
        }
    }
}