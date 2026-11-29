using SistemaTicketApi.DTOs.Administradores;

namespace SistemaTicketApi.Negocio
{
    public interface IAdministradorNegocio
    {
        Task<AdministradorRespuestaDto> RegistrarAsync(AdministradorRegistroDto administrador);

        Task<AdministradorRespuestaDto> LoginAsync(AdministradorLoginDto administrador);
    }
}