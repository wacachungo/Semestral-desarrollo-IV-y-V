using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace SistemaTicketApi.Entidades;

[Index("CodigoSeguimiento", Name = "UQ__Tickets__6A877754FF03B3CA", IsUnique = true)]
public partial class Ticket
{
    [Key]
    public int IdTicket { get; set; }

    [StringLength(30)]
    [Unicode(false)]
    public string CodigoSeguimiento { get; set; } = null!;

    [StringLength(500)]
    [Unicode(false)]
    public string Descripcion { get; set; } = null!;

    [Column(TypeName = "datetime")]
    public DateTime FechaCreacion { get; set; }

    public int IdUsuario { get; set; }

    public int? IdAdministrador { get; set; }

    public int IdCategoria { get; set; }

    public int IdEstado { get; set; }

    [ForeignKey("IdAdministrador")]
    [InverseProperty("Tickets")]
    public virtual Administradore? IdAdministradorNavigation { get; set; }

    [ForeignKey("IdCategoria")]
    [InverseProperty("Tickets")]
    public virtual Categoria IdCategoriaNavigation { get; set; } = null!;

    [ForeignKey("IdEstado")]
    [InverseProperty("Tickets")]
    public virtual Estado IdEstadoNavigation { get; set; } = null!;

    [ForeignKey("IdUsuario")]
    [InverseProperty("Tickets")]
    public virtual Usuario IdUsuarioNavigation { get; set; } = null!;
}
