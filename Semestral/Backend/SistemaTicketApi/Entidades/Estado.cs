using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace SistemaTicketApi.Entidades;

[Index("NombreEstado", Name = "UQ__Estados__6CE50615554496FF", IsUnique = true)]
public partial class Estado
{
    [Key]
    public int IdEstado { get; set; }

    [StringLength(30)]
    [Unicode(false)]
    public string NombreEstado { get; set; } = null!;

    [InverseProperty("IdEstadoNavigation")]
    public virtual ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();
}
