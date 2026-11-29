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

        [HttpGet]
        public async Task<IActionResult> ObtenerTodos()
        {
            var estados = await _estadoNegocio.ObtenerTodosAsync();

            return Ok(estados);
        }
    }
}