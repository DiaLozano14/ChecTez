using ChecTezAPI.Models;
using Microsoft.AspNetCore.SignalR;

namespace ChecTezAPI.Hubs
{
    public class CoordenadaCombiDto
    {
        public int UnidadId { get; set; }
        public string NumeroEconomico { get; set; } = string.Empty;
        public string Ruta { get; set; } = string.Empty;
        public double Lat { get; set; }
        public double Lng { get; set; }
        public string Hora { get; set; } = string.Empty;
    }

    public class CombisHub : Hub
    {
        private readonly ChecTezDbContext _context;

        public CombisHub(ChecTezDbContext context)
        {
            _context = context;
        }

        public async Task EnviarCoordenadas(CoordenadaCombiDto coord)
        {
            var ubicacion = new Ubicaciones
            {
                UnidadId = coord.UnidadId,
                Latitud = coord.Lat,
                Longitud = coord.Lng,
                FechaHora = DateTime.Now
            };
            _context.Ubicaciones.Add(ubicacion);
            await _context.SaveChangesAsync();

            await Clients.All.SendAsync("RecibirCoords", coord);
        }
    }
}