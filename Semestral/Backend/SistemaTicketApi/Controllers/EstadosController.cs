using Microsoft.AspNetCore.Mvc;
using SistemaTicketApi.Negocio;

namespace SistemaTicketApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EstadosController : ControllerBase
    {
        private readonly IEstadoNegocio _estadoNegocio;

        public EstadosController(IEstadoNegocio estadoNegocio)
        {
            _estadoNegocio = estadoNegocio;
        }

        // Obtener todos los estados
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> ObtenerTodos()
        {
            var estados = await _estadoNegocio.ObtenerTodosAsync();

            return Ok(estados);
        }
    }
}
