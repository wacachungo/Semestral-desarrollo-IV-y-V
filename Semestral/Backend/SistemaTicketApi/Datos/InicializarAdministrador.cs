using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Datos
{
    public class InicializarAdministrador
    {
        public static async Task InicializarAsync(
            IServiceProvider servicios,
            IConfiguration configuracion)
        {
            using var scope = servicios.CreateScope();

            var contexto = scope.ServiceProvider
                .GetRequiredService<TicketsDbContext>();

            var passwordHasher = scope.ServiceProvider
                .GetRequiredService<IPasswordHasher<Administradore>>();

            if (await contexto.Administradores.AnyAsync())
                return;

            var nombre = configuracion["AdminInicial:Nombre"];
            var correo = configuracion["AdminInicial:Correo"];
            var password = configuracion["AdminInicial:Password"];

            if (string.IsNullOrWhiteSpace(nombre) ||
                string.IsNullOrWhiteSpace(correo) ||
                string.IsNullOrWhiteSpace(password))
                return;

            var administrador = new Administradore
            {
                Nombre = nombre,
                Correo = correo.Trim().ToLower()
            };

            administrador.PasswordHash = passwordHasher.HashPassword(
                administrador,
                password
            );

            contexto.Administradores.Add(administrador);

            await contexto.SaveChangesAsync();
        }
    }
}