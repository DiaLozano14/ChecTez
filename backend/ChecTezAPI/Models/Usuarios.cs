using System;
using System.Collections.Generic;

namespace ChecTezAPI.Models;

public partial class Usuarios
{
    public int Id { get; set; }

    public string Nombre { get; set; } = null!;

    public string Correo { get; set; } = null!;

    public string Password { get; set; } = null!;

    public string Rol { get; set; } = null!;

    public virtual ICollection<Incidencias> Incidencias { get; set; } = new List<Incidencias>();

    public virtual ICollection<Unidades> Unidades { get; set; } = new List<Unidades>();
}
