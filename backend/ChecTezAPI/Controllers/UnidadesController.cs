using ChecTezAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ChecTezAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UnidadesController : ControllerBase
    {
        private readonly ChecTezDbContext _context;

        public UnidadesController(ChecTezDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetUnidades()
        {
            var unidades = await (from u in _context.Unidades
                                  join r in _context.Rutas on u.RutaId equals r.Id
                                  select new
                                  {
                                      u.Id,
                                      u.NumeroEconomico,
                                      u.Placas,
                                      u.RutaId,
                                      NombreRuta = r.Nombre,
                                      u.ChoferId,
                                      u.EnServicio
                                  }).ToListAsync();

            return Ok(unidades);
        }
    }
}