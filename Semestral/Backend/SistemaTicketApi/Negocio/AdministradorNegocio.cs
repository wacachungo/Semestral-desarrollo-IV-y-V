using System.Net.Mail;
using Microsoft.AspNetCore.Identity;
using SistemaTicketApi.Datos;
using SistemaTicketApi.DTOs.Administradores;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Negocio
{
    public class AdministradorNegocio : IAdministradorNegocio
    {
        private readonly IAdministradorDatos _administradorDatos;
        private readonly IPasswordHasher<Administradore> _passwordHasher;

        public AdministradorNegocio(
            IAdministradorDatos administradorDatos,
            IPasswordHasher<Administradore> passwordHasher)
        {
            _administradorDatos = administradorDatos;
            _passwordHasher = passwordHasher;
        }

        public async Task<AdministradorRespuestaDto> RegistrarAsync(
            AdministradorRegistroDto administrador)
        {
            if (string.IsNullOrWhiteSpace(administrador.Nombre) ||
                string.IsNullOrWhiteSpace(administrador.Correo) ||
                string.IsNullOrWhiteSpace(administrador.Password))
            {
                throw new ArgumentException("Todos los campos son obligatorios.");
            }

            if (administrador.Nombre.Length > 100)
                throw new ArgumentException("El nombre no puede superar los 100 caracteres.");

            string correo = administrador.Correo.Trim().ToLower();

            if (!MailAddress.TryCreate(correo, out _))
                throw new ArgumentException("El correo no tiene un formato válido.");

            if (correo.Length > 100)
                throw new ArgumentException("El correo no puede superar los 100 caracteres.");

            if (administrador.Password.Length < 8)
                throw new ArgumentException("La contraseña debe tener al menos 8 caracteres.");

            if (await _administradorDatos.ExisteCorreoAsync(correo))
                throw new InvalidOperationException("El correo ya está registrado.");

            var nuevoAdministrador = new Administradore
            {
                Nombre = administrador.Nombre.Trim(),
                Correo = correo
            };

            nuevoAdministrador.PasswordHash = _passwordHasher.HashPassword(
                nuevoAdministrador,
                administrador.Password
            );

            await _administradorDatos.RegistrarAsync(nuevoAdministrador);

            return new AdministradorRespuestaDto
            {
                IdAdministrador = nuevoAdministrador.IdAdministrador,
                Nombre = nuevoAdministrador.Nombre,
                Correo = nuevoAdministrador.Correo
            };
        }

        public async Task<AdministradorRespuestaDto> LoginAsync(
            AdministradorLoginDto administrador)
        {
            if (string.IsNullOrWhiteSpace(administrador.Correo) ||
                string.IsNullOrWhiteSpace(administrador.Password))
            {
                throw new ArgumentException("Debe ingresar el correo y la contraseña.");
            }

            string correo = administrador.Correo.Trim().ToLower();

            var administradorEncontrado =
                await _administradorDatos.ObtenerPorCorreoAsync(correo);

            if (administradorEncontrado == null)
                throw new UnauthorizedAccessException("Correo o contraseña incorrectos.");

            var resultado = _passwordHasher.VerifyHashedPassword(
                administradorEncontrado,
                administradorEncontrado.PasswordHash,
                administrador.Password
            );

            if (resultado == PasswordVerificationResult.Failed)
                throw new UnauthorizedAccessException("Correo o contraseña incorrectos.");

            return new AdministradorRespuestaDto
            {
                IdAdministrador = administradorEncontrado.IdAdministrador,
                Nombre = administradorEncontrado.Nombre,
                Correo = administradorEncontrado.Correo
            };
        }
    }
}