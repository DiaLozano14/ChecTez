using System;
using System.Collections.Generic;

namespace ChecTezAPI.Models;

public partial class Unidades
{
    public int Id { get; set; }

    public string NumeroEconomico { get; set; } = null!;

    public string Placas { get; set; } = null!;

    public int RutaId { get; set; }

    public int ChoferId { get; set; }

    public bool EnServicio { get; set; }

    public virtual Usuarios Chofer { get; set; } = null!;

    public virtual ICollection<Incidencias> Incidencias { get; set; } = new List<Incidencias>();

    public virtual Rutas Ruta { get; set; } = null!;

    public virtual ICollection<Ubicaciones> Ubicaciones { get; set; } = new List<Ubicaciones>();
}
