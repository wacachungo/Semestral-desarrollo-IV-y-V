using SistemaTicketApi.Datos;
using SistemaTicketApi.DTOs.Categorias;

namespace SistemaTicketApi.Negocio
{
    public class CategoriaNegocio : ICategoriaNegocio
    {
        private readonly ICategoriaDatos _categoriaDatos;

        public CategoriaNegocio(ICategoriaDatos categoriaDatos)
        {
            _categoriaDatos = categoriaDatos;
        }

        public async Task<List<CategoriaRespuestaDto>> ObtenerTodasAsync()
        {
            var categorias = await _categoriaDatos.ObtenerTodasAsync();

            return categorias.Select(c => new CategoriaRespuestaDto
            {
                IdCategoria = c.IdCategoria,
                NombreCategoria = c.NombreCategoria
            }).ToList();
        }
    }
}