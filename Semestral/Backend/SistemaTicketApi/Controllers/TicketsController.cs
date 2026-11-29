using Microsoft.AspNetCore.Mvc;
using SistemaTicketApi.DTOs.Tickets;
using SistemaTicketApi.Negocio;

namespace SistemaTicketApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TicketsController : ControllerBase
    {
        private readonly ITicketNegocio _ticketNegocio;

        public TicketsController(ITicketNegocio ticketNegocio)
        {
            _ticketNegocio = ticketNegocio;
        }

        [HttpPost]
        public async Task<IActionResult> Registrar(TicketRegistroDto ticket)
        {
            try
            {
                var respuesta = await _ticketNegocio.RegistrarAsync(ticket);

                return StatusCode(201, respuesta);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { mensaje = ex.Message });
            }
        }

        [HttpGet("usuario/{idUsuario}")]
        public async Task<IActionResult> ObtenerPorUsuario(int idUsuario)
        {
            try
            {
                var tickets = await _ticketNegocio.ObtenerPorUsuarioAsync(idUsuario);

                return Ok(tickets);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
        }
        [HttpGet("seguimiento/{codigo}")]
        public async Task<IActionResult> ObtenerPorCodigo(string codigo)
        {
            try
            {
                var ticket = await _ticketNegocio.ObtenerPorCodigoAsync(codigo);

                return Ok(ticket);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { mensaje = ex.Message });
            }
        }

        [HttpGet("todos")]
        public async Task<IActionResult> ObtenerTodos()
        {
            var tickets = await _ticketNegocio.ObtenerTodosAsync();

            return Ok(tickets);
        }
        [HttpGet("filtrar")]
        public async Task<IActionResult> ObtenerFiltrados(
    [FromQuery] int? idEstado,
    [FromQuery] int? idCategoria)
        {
            try
            {
                var tickets = await _ticketNegocio.ObtenerFiltradosAsync(
                    idEstado,
                    idCategoria
                );

                return Ok(tickets);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
        }
        [HttpPut("{idTicket}/estado")]
        public async Task<IActionResult> ActualizarEstado(
    int idTicket,
    TicketActualizarEstadoDto datos)
        {
            try
            {
                await _ticketNegocio.ActualizarEstadoAsync(idTicket, datos);

                return Ok(new { mensaje = "Estado del ticket actualizado correctamente." });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { mensaje = ex.Message });
            }
        }
        [HttpDelete("{idTicket}")]
        public async Task<IActionResult> Eliminar(int idTicket)
        {
            try
            {
                await _ticketNegocio.EliminarAsync(idTicket);

                return NoContent();
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { mensaje = ex.Message });
            }
        }
    }
}