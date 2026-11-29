using ChecTezAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ChecTezAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RutasController : ControllerBase
    {
        private readonly ChecTezDbContext _context;

        public RutasController(ChecTezDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetRutas()
        {
            return Ok(await _context.Rutas.ToListAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetRuta(int id)
        {
            var ruta = await _context.Rutas.FindAsync(id);
            return ruta == null ? NotFound() : Ok(ruta);
        }
    }
}