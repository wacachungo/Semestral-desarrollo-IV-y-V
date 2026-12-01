using System.Net.Mail;
using Microsoft.AspNetCore.Identity;
using SistemaTicketApi.Datos;
using SistemaTicketApi.DTOs.Usuarios;
using SistemaTicketApi.Entidades;

namespace SistemaTicketApi.Negocio
{
    public class UsuarioNegocio : IUsuarioNegocio
    {
        private readonly IUsuarioDatos _usuarioDatos;
        private readonly IPasswordHasher<Usuario> _passwordHasher;
        public UsuarioNegocio(
            IUsuarioDatos usuarioDatos,
            IPasswordHasher<Usuario> passwordHasher)
        {
            _usuarioDatos = usuarioDatos;
            _passwordHasher = passwordHasher;
        }

        public async Task<UsuarioRespuestaDto> RegistrarAsync(
            UsuarioRegistroDto datos)
        {
            // Validar campos vacíos
            if (string.IsNullOrWhiteSpace(datos.Nombre) ||
                string.IsNullOrWhiteSpace(datos.Correo) ||
                string.IsNullOrWhiteSpace(datos.Telefono) ||
                string.IsNullOrWhiteSpace(datos.Password))
            {
                throw new ArgumentException(
                    "Todos los campos son obligatorios.");
            }

            // Validar longitud del nombre
            if (datos.Nombre.Trim().Length > 100)
            {
                throw new ArgumentException(
                    "El nombre no puede superar los 100 caracteres.");
            }

            // Validar correo
            if (!MailAddress.TryCreate(datos.Correo.Trim(), out _))
            {
                throw new ArgumentException(
                    "El formato del correo no es válido.");
            }

            if (datos.Correo.Trim().Length > 100)
            {
                throw new ArgumentException(
                    "El correo no puede superar los 100 caracteres.");
            }

            // Validar teléfono
            if (datos.Telefono.Trim().Length > 20)
            {
                throw new ArgumentException(
                    "El teléfono no puede superar los 20 caracteres.");
            }
             if(!Regex.IsMatch(datos.Telefono.Trim(), @"^\d{4}-\d{4}$"))
             {
                 throw new ArgumentException("El teléfono debe tener el formato XXXX-XXXX.");
            }

            // Validar contraseña
            if (datos.Password.Length < 8)
            {
                throw new ArgumentException(
                    "La contraseña debe tener al menos 8 caracteres.");
            }

            string correo = datos.Correo.Trim().ToLowerInvariant();

            // Comprobar si el correo ya existe
            if (await _usuarioDatos.ExisteCorreoAsync(correo))
            {
                throw new InvalidOperationException(
                    "El correo electrónico ya está registrado.");
            }

            // Crear el usuario
            Usuario usuario = new Usuario
            {
                Nombre = datos.Nombre.Trim(),
                Correo = correo,
                Telefono = datos.Telefono.Trim()
            };

            // Generar hash de la contraseña
            usuario.PasswordHash = _passwordHasher.HashPassword(
                usuario,
                datos.Password);

            // Guardar en la base de datos
            Usuario usuarioGuardado =
                await _usuarioDatos.RegistrarAsync(usuario);

            // Preparar respuesta
            UsuarioRespuestaDto respuesta = new UsuarioRespuestaDto
            {
                IdUsuario = usuarioGuardado.IdUsuario,
                Nombre = usuarioGuardado.Nombre,
                Correo = usuarioGuardado.Correo,
                Telefono = usuarioGuardado.Telefono
            };

            return respuesta;
        }

        public async Task<UsuarioRespuestaDto> LoginAsync(UsuarioLoginDto usuario)
        {
            if (string.IsNullOrWhiteSpace(usuario.Correo) ||
                string.IsNullOrWhiteSpace(usuario.Password))
            {
                throw new ArgumentException("Debe ingresar el correo y la contraseña.");
            }

            string correo = usuario.Correo.Trim().ToLower();

            var usuarioEncontrado = await _usuarioDatos.ObtenerPorCorreoAsync(correo);

            if (usuarioEncontrado == null)
            {
                throw new UnauthorizedAccessException("Correo o contraseña incorrectos.");
            }

            var resultado = _passwordHasher.VerifyHashedPassword(
                usuarioEncontrado,
                usuarioEncontrado.PasswordHash,
                usuario.Password
            );

            if (resultado == PasswordVerificationResult.Failed)
            {
                throw new UnauthorizedAccessException("Correo o contraseña incorrectos.");
            }

            return new UsuarioRespuestaDto
            {
                IdUsuario = usuarioEncontrado.IdUsuario,
                Nombre = usuarioEncontrado.Nombre,
                Correo = usuarioEncontrado.Correo,
                Telefono = usuarioEncontrado.Telefono
            };
        }
    }
}