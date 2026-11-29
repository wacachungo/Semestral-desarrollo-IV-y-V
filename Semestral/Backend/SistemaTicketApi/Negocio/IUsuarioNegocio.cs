using SistemaTicketApi.DTOs.Usuarios;

namespace SistemaTicketApi.Negocio
{
    public interface IUsuarioNegocio
    {
        Task<UsuarioRespuestaDto> RegistrarAsync(UsuarioRegistroDto usuario);

        Task<UsuarioRespuestaDto> LoginAsync(UsuarioLoginDto usuario);
    }
}