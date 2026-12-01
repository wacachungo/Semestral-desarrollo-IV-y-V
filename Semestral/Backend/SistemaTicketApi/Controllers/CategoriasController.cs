
using Microsoft.AspNetCore.Mvc;
using SistemaTicketApi.Negocio;

namespace SistemaTicketApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriasController : ControllerBase
    {
        private readonly ICategoriaNegocio _categoriaNegocio;

        public CategoriasController(ICategoriaNegocio categoriaNegocio)
        {
            _categoriaNegocio = categoriaNegocio;
        }

        // Obtener todas las categorías
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> ObtenerTodas()
        {
            var categorias = await _categoriaNegocio.ObtenerTodasAsync();

            return Ok(categorias);
        }
    }
}
