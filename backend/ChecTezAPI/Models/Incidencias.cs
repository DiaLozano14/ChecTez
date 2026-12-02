using System;
using System.Collections.Generic;

namespace ChecTezAPI.Models;

public partial class Incidencias
{
    public int Id { get; set; }

    public int UnidadId { get; set; }

    public int UsuarioId { get; set; }

    public string Tipo { get; set; } = null!;

    public string Descripcion { get; set; } = null!;

    public DateTime FechaHora { get; set; }

    public string Estado { get; set; } = null!;

    public virtual Unidades Unidad { get; set; } = null!;

    public virtual Usuarios Usuario { get; set; } = null!;
}
