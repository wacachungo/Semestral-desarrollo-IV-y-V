using Microsoft.AspNetCore.Mvc;
using SistemaTicketApi.DTOs.Administradores;
using SistemaTicketApi.Negocio;

namespace SistemaTicketApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdministradoresController : ControllerBase
    {
        private readonly IAdministradorNegocio _administradorNegocio;

        public AdministradoresController(IAdministradorNegocio administradorNegocio)
        {
            _administradorNegocio = administradorNegocio;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(AdministradorLoginDto administrador)
        {
            try
            {
                var respuesta = await _administradorNegocio.LoginAsync(administrador);

                return Ok(respuesta);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { mensaje = ex.Message });
            }
        }
    }
}