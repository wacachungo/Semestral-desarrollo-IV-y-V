using SistemaTicketApi.Datos;
using SistemaTicketApi.DTOs.Estados;

namespace SistemaTicketApi.Negocio
{
    public class EstadoNegocio : IEstadoNegocio
    {
        private readonly IEstadoDatos _estadoDatos;

        public EstadoNegocio(IEstadoDatos estadoDatos)
        {
            _estadoDatos = estadoDatos;
        }

        public async Task<List<EstadoRespuestaDto>> ObtenerTodosAsync()
        {
            var estados = await _estadoDatos.ObtenerTodosAsync();

            return estados.Select(e => new EstadoRespuestaDto
            {
                IdEstado = e.IdEstado,
                NombreEstado = e.NombreEstado
            }).ToList();
        }
    }
}