using Microsoft.EntityFrameworkCore;
using SistemaTicketApi.Datos;
using Microsoft.AspNetCore.Identity;
using SistemaTicketApi.Entidades;
using SistemaTicketApi.Negocio;


var builder = WebApplication.CreateBuilder(args);

// Registrar servicios de usuarios
builder.Services.AddScoped<IUsuarioDatos, UsuarioDatos>();

builder.Services.AddScoped<IUsuarioNegocio, UsuarioNegocio>();

builder.Services.AddScoped<IAdministradorDatos, AdministradorDatos>();

builder.Services.AddScoped<IAdministradorNegocio, AdministradorNegocio>();

builder.Services.AddScoped<IPasswordHasher<Administradore>, PasswordHasher<Administradore>>();

builder.Services.AddScoped<ICategoriaDatos, CategoriaDatos>();

builder.Services.AddScoped<ICategoriaNegocio, CategoriaNegocio>();

builder.Services.AddScoped<IEstadoDatos, EstadoDatos>();

builder.Services.AddScoped<IEstadoNegocio, EstadoNegocio>();

builder.Services.AddScoped<ITicketDatos, TicketDatos>();

builder.Services.AddScoped<ITicketNegocio, TicketNegocio>();

// Servicio para generar y verificar contraseñas
builder.Services.AddScoped<IPasswordHasher<Usuario>, PasswordHasher<Usuario>>();

builder.Services.AddControllers();
builder.Services.AddDbContext<TicketsDbContext>(opciones =>
    opciones.UseSqlServer(
        builder.Configuration.GetConnectionString("ConexionSQL")
    )
);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();

}
app.UseHttpsRedirection();

app.MapControllers();

// Crear el administrador inicial
await InicializarAdministrador.InicializarAsync(
    app.Services,
    app.Configuration
);

app.Run();
