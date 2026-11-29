using System;
using System.Collections.Generic;

namespace ChecTezAPI.Models;

public partial class Ubicaciones
{
    public int Id { get; set; }

    public int UnidadId { get; set; }

    public double Latitud { get; set; }

    public double Longitud { get; set; }

    public DateTime FechaHora { get; set; }

    public virtual Unidades Unidad { get; set; } = null!;
}
