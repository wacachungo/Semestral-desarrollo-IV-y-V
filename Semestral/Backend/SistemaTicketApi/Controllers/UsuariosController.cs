
using Microsoft.AspNetCore.Mvc;
using SistemaTicketApi.DTOs.Usuarios;
using SistemaTicketApi.Negocio;

namespace SistemaTicketApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly IUsuarioNegocio _usuarioNegocio;

        public UsuariosController(IUsuarioNegocio usuarioNegocio)
        {
            _usuarioNegocio = usuarioNegocio;
        }

        // Registrar un usuario
        [HttpPost("registrar")]
        [ProducesResponseType(typeof(UsuarioRespuestaDto), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Registrar(UsuarioRegistroDto datos)
        {
            try
            {
                UsuarioRespuestaDto respuesta =
                    await _usuarioNegocio.RegistrarAsync(datos);

                return StatusCode(201, respuesta);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new
                {
                    mensaje = ex.Message
                });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new
                {
                    mensaje = ex.Message
                });
            }
        }

        // Iniciar sesión
        [HttpPost("login")]
        [ProducesResponseType(typeof(UsuarioRespuestaDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> Login(UsuarioLoginDto usuario)
        {
            try
            {
                var respuesta = await _usuarioNegocio.LoginAsync(usuario);

                return Ok(respuesta);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new
                {
                    mensaje = ex.Message
                });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new
                {
                    mensaje = ex.Message
                });
            }
        }
    }
}
