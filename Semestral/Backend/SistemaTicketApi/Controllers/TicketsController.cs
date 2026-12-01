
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

        // Registrar un ticket
        [HttpPost]
        [ProducesResponseType(typeof(TicketRespuestaDto), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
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

        // Obtener tickets de un usuario
        [HttpGet("usuario/{idUsuario}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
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

        // Obtener ticket por código de seguimiento
        [HttpGet("seguimiento/{codigo}")]
        [ProducesResponseType(typeof(TicketRespuestaDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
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

        // Obtener todos los tickets
        [HttpGet("todos")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> ObtenerTodos()
        {
            var tickets = await _ticketNegocio.ObtenerTodosAsync();

            return Ok(tickets);
        }

        // Filtrar tickets por estado y categoría
        [HttpGet("filtrar")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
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

        // Actualizar estado de un ticket
        [HttpPut("{idTicket}/estado")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> ActualizarEstado(
            int idTicket,
            TicketActualizarEstadoDto datos)
        {
            try
            {
                await _ticketNegocio.ActualizarEstadoAsync(idTicket, datos);

                return Ok(new
                {
                    mensaje = "Estado del ticket actualizado correctamente."
                });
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

        // Eliminar un ticket
        [HttpDelete("{idTicket}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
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
