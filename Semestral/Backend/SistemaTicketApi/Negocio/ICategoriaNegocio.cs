using SistemaTicketApi.DTOs.Categorias;

namespace SistemaTicketApi.Negocio
{
    public interface ICategoriaNegocio
    {
        Task<List<CategoriaRespuestaDto>> ObtenerTodasAsync();
    }
}