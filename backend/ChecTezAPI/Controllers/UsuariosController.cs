using ChecTezAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ChecTezAPI.Controllers
{
    public record LoginDto(string Correo, string Password);
    public record RegistroDto(string Nombre, string Correo, string Password, string Rol);

    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly ChecTezDbContext _context;

        public UsuariosController(ChecTezDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var user = await _context.Usuarios
                .FirstOrDefaultAsync(u => u.Correo == dto.Correo && u.Password == dto.Password);

            if (user == null)
                return Unauthorized(new { mensaje = "Correo o contraseña incorrectos" });

            var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray());
            return Ok(new
            {
                usuario = new { user.Id, user.Nombre, user.Correo, user.Rol },
                token
            });
        }

        [HttpPost("registro")]
        public async Task<IActionResult> Registro([FromBody] RegistroDto dto)
        {
            if (await _context.Usuarios.AnyAsync(u => u.Correo == dto.Correo))
                return BadRequest(new { mensaje = "El correo ya está registrado" });

            var nuevo = new Usuarios
            {
                Nombre = dto.Nombre,
                Correo = dto.Correo,
                Password = dto.Password,
                Rol = dto.Rol == "chofer" ? "chofer" : "pasajero"
            };

            _context.Usuarios.Add(nuevo);
            await _context.SaveChangesAsync();

            return Ok(new { nuevo.Id, nuevo.Nombre, nuevo.Correo, nuevo.Rol });
        }
    }
}