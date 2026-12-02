using System;
using System.Collections.Generic;

namespace ChecTezAPI.Models;

public partial class Rutas
{
    public int Id { get; set; }

    public string Nombre { get; set; } = null!;

    public string Origen { get; set; } = null!;

    public string Destino { get; set; } = null!;

    public decimal Tarifa { get; set; }

    public string Color { get; set; } = null!;

    public bool Activa { get; set; }

    public virtual ICollection<Unidades> Unidades { get; set; } = new List<Unidades>();
}
