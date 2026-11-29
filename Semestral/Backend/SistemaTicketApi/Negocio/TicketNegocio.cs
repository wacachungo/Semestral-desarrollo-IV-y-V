using SistemaTicketApi.Datos;
using SistemaTicketApi.DTOs.Tickets;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Negocio
{
    public class TicketNegocio : ITicketNegocio
    {
        private readonly ITicketDatos _ticketDatos;

        public TicketNegocio(ITicketDatos ticketDatos)
        {
            _ticketDatos = ticketDatos;
        }

        public async Task<TicketRespuestaDto> RegistrarAsync(TicketRegistroDto ticket)
        {
            if (string.IsNullOrWhiteSpace(ticket.Descripcion))
                throw new ArgumentException("La descripción es obligatoria.");

            if (ticket.Descripcion.Length > 500)
                throw new ArgumentException("La descripción no puede superar los 500 caracteres.");

            if (ticket.IdUsuario <= 0)
                throw new ArgumentException("El usuario no es válido.");

            if (ticket.IdCategoria <= 0)
                throw new ArgumentException("La categoría no es válida.");

            if (!await _ticketDatos.ExisteUsuarioAsync(ticket.IdUsuario))
                throw new ArgumentException("El usuario no existe.");

            var categoria = await _ticketDatos.ObtenerCategoriaAsync(ticket.IdCategoria);

            if (categoria == null)
                throw new ArgumentException("La categoría no existe.");

            var estado = await _ticketDatos.ObtenerEstadoPendienteAsync();

            if (estado == null)
                throw new InvalidOperationException("No se encontró el estado Pendiente.");

            var nuevoTicket = new Ticket
            {
                CodigoSeguimiento = "TK-" + Guid.NewGuid().ToString("N")[..12].ToUpper(),
                Descripcion = ticket.Descripcion.Trim(),
                FechaCreacion = DateTime.Now,
                IdUsuario = ticket.IdUsuario,
                IdCategoria = ticket.IdCategoria,
                IdEstado = estado.IdEstado
            };

            await _ticketDatos.RegistrarAsync(nuevoTicket);

            return new TicketRespuestaDto
            {
                IdTicket = nuevoTicket.IdTicket,
                CodigoSeguimiento = nuevoTicket.CodigoSeguimiento,
                Descripcion = nuevoTicket.Descripcion,
                FechaCreacion = nuevoTicket.FechaCreacion,
                NombreCategoria = categoria.NombreCategoria,
                NombreEstado = estado.NombreEstado
            };
        }

        public async Task<List<TicketRespuestaDto>> ObtenerPorUsuarioAsync(int idUsuario)
        {
            if (idUsuario <= 0)
                throw new ArgumentException("El usuario no es válido.");

            if (!await _ticketDatos.ExisteUsuarioAsync(idUsuario))
                throw new ArgumentException("El usuario no existe.");

            var tickets = await _ticketDatos.ObtenerPorUsuarioAsync(idUsuario);

            return tickets.Select(t => new TicketRespuestaDto
            {
                IdTicket = t.IdTicket,
                CodigoSeguimiento = t.CodigoSeguimiento,
                Descripcion = t.Descripcion,
                FechaCreacion = t.FechaCreacion,
                NombreCategoria = t.IdCategoriaNavigation.NombreCategoria,
                NombreEstado = t.IdEstadoNavigation.NombreEstado
            }).ToList();
        }

        public async Task<TicketRespuestaDto> ObtenerPorCodigoAsync(string codigo)
        {
            if (string.IsNullOrWhiteSpace(codigo))
                throw new ArgumentException("Debe ingresar un código de seguimiento.");

            var ticket = await _ticketDatos.ObtenerPorCodigoAsync(codigo.Trim());

            if (ticket == null)
                throw new KeyNotFoundException("No se encontró ningún ticket con ese código.");

            return new TicketRespuestaDto
            {
                IdTicket = ticket.IdTicket,
                CodigoSeguimiento = ticket.CodigoSeguimiento,
                Descripcion = ticket.Descripcion,
                FechaCreacion = ticket.FechaCreacion,
                NombreCategoria = ticket.IdCategoriaNavigation.NombreCategoria,
                NombreEstado = ticket.IdEstadoNavigation.NombreEstado
            };
        }
        public async Task<List<TicketAdministradorRespuestaDto>> ObtenerTodosAsync()
        {
            var tickets = await _ticketDatos.ObtenerTodosAsync();

            return tickets.Select(t => new TicketAdministradorRespuestaDto
            {
                IdTicket = t.IdTicket,
                CodigoSeguimiento = t.CodigoSeguimiento,
                Descripcion = t.Descripcion,
                FechaCreacion = t.FechaCreacion,

                NombreUsuario = t.IdUsuarioNavigation.Nombre,
                CorreoUsuario = t.IdUsuarioNavigation.Correo,
                TelefonoUsuario = t.IdUsuarioNavigation.Telefono,

                NombreCategoria = t.IdCategoriaNavigation.NombreCategoria,
                NombreEstado = t.IdEstadoNavigation.NombreEstado,

                NombreAdministrador = t.IdAdministradorNavigation != null
                    ? t.IdAdministradorNavigation.Nombre
                    : null

            }).ToList();
        }
        public async Task<List<TicketAdministradorRespuestaDto>> ObtenerFiltradosAsync(int? idEstado, int? idCategoria)
        {
            if (idEstado.HasValue && idEstado <= 0)
                throw new ArgumentException("El estado no es válido.");

            if (idCategoria.HasValue && idCategoria <= 0)
                throw new ArgumentException("La categoría no es válida.");
            if (idEstado.HasValue)
            {
                var estado = await _ticketDatos.ObtenerEstadoPorIdAsync(idEstado.Value);

                if (estado == null)
                    throw new ArgumentException("El estado seleccionado no existe.");
            }

            if (idCategoria.HasValue)
            {
                var categoria = await _ticketDatos.ObtenerCategoriaAsync(idCategoria.Value);

                if (categoria == null)
                    throw new ArgumentException("La categoría seleccionada no existe.");
            }

            var tickets = await _ticketDatos.ObtenerFiltradosAsync(idEstado, idCategoria);

            return tickets.Select(t => new TicketAdministradorRespuestaDto
            {
                IdTicket = t.IdTicket,
                CodigoSeguimiento = t.CodigoSeguimiento,
                Descripcion = t.Descripcion,
                FechaCreacion = t.FechaCreacion,

                NombreUsuario = t.IdUsuarioNavigation.Nombre,
                CorreoUsuario = t.IdUsuarioNavigation.Correo,
                TelefonoUsuario = t.IdUsuarioNavigation.Telefono,

                NombreCategoria = t.IdCategoriaNavigation.NombreCategoria,
                NombreEstado = t.IdEstadoNavigation.NombreEstado,

                NombreAdministrador = t.IdAdministradorNavigation != null
                    ? t.IdAdministradorNavigation.Nombre
                    : null

            }).ToList();
        }
        public async Task ActualizarEstadoAsync(int idTicket, TicketActualizarEstadoDto datos)
        {
            if (idTicket <= 0)
                throw new ArgumentException("El identificador del ticket no es válido.");

            if (datos.IdEstado <= 0)
                throw new ArgumentException("Debe seleccionar un estado válido.");

            var ticket = await _ticketDatos.ObtenerPorIdAsync(idTicket);

            if (ticket == null)
                throw new KeyNotFoundException("No se encontró el ticket.");

            var estado = await _ticketDatos.ObtenerEstadoPorIdAsync(datos.IdEstado);

            if (estado == null)
                throw new ArgumentException("El estado seleccionado no existe.");

            ticket.IdEstado = estado.IdEstado;

            await _ticketDatos.ActualizarEstadoAsync(ticket);
        }

        public async Task EliminarAsync(int idTicket)
        {
            if (idTicket <= 0)
                throw new ArgumentException("El identificador del ticket no es válido.");

            var ticket = await _ticketDatos.ObtenerPorIdAsync(idTicket);

            if (ticket == null)
                throw new KeyNotFoundException("No se encontró el ticket que desea eliminar.");

            await _ticketDatos.EliminarAsync(ticket);
        }
    }
}