using ChecTezAPI.Hubs;
using ChecTezAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

namespace ChecTezAPI.Controllers
{
    public record CrearIncidenciaDto(int UnidadId, int UsuarioId, string Tipo, string Descripcion);

    [Route("api/[controller]")]
    [ApiController]
    public class IncidenciasController : ControllerBase
    {
        private readonly ChecTezDbContext _context;
        private readonly IHubContext<CombisHub> _hub;

        public IncidenciasController(ChecTezDbContext context, IHubContext<CombisHub> hub)
        {
            _context = context;
            _hub = hub;
        }

        [HttpGet]
        public async Task<IActionResult> GetIncidencias()
        {
            var lista = await _context.Incidencias
                .OrderByDescending(i => i.FechaHora)
                .Select(i => new
                {
                    i.Id,
                    i.UnidadId,
                    i.UsuarioId,
                    i.Tipo,
                    i.Descripcion,
                    FechaHora = i.FechaHora.ToString("yyyy-MM-dd HH:mm"),
                    i.Estado
                })
                .ToListAsync();

            return Ok(lista);
        }

        [HttpPost]
        public async Task<IActionResult> CrearIncidencia([FromBody] CrearIncidenciaDto dto)
        {
            var nueva = new Incidencias
            {
                UnidadId = dto.UnidadId,
                UsuarioId = dto.UsuarioId,
                Tipo = dto.Tipo,
                Descripcion = dto.Descripcion,
                FechaHora = DateTime.Now,
                Estado = "Activa"
            };

            _context.Incidencias.Add(nueva);
            await _context.SaveChangesAsync();

            var respuesta = new
            {
                nueva.Id,
                nueva.UnidadId,
                nueva.UsuarioId,
                nueva.Tipo,
                nueva.Descripcion,
                FechaHora = nueva.FechaHora.ToString("yyyy-MM-dd HH:mm"),
                nueva.Estado
            };

            await _hub.Clients.All.SendAsync("NuevaIncidencia", respuesta);
            return Ok(respuesta);
        }
    }
}