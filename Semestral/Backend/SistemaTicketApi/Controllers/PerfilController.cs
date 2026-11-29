using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace SistemaTicketApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PerfilController : ControllerBase
    {
        [HttpGet]
        [Authorize(Roles = "Usuario")]
        public IActionResult ObtenerPerfil()
        {
            var idUsuario = User.FindFirst(
                ClaimTypes.NameIdentifier)?.Value;

            var nombre = User.FindFirst(
                ClaimTypes.Name)?.Value;

            var correo = User.FindFirst(
                ClaimTypes.Email)?.Value;

            return Ok(new
            {
                mensaje = "Acceso autorizado.",
                idUsuario,
                nombre,
                correo
            });
        }
    }
}