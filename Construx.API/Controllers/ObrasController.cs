using Construx.API.Models;
using Construx.API.Repositories.Interface;
using Microsoft.AspNetCore.Mvc;

namespace Construx.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ObrasController : ControllerBase
    {
        private readonly IObraRepository _obraRepository;

        public ObrasController(IObraRepository obraRepository)
        {
            _obraRepository = obraRepository;
        }

        // GET: api/obras
        [HttpGet]
        public async Task<IActionResult> GetTodasObras()
        {
            var obras = await _obraRepository.BuscarTodasObras();
            return Ok(obras);
        }

        // GET: api/obras/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetObraPorId(int id)
        {
            var obra = await _obraRepository.BuscarObraPorId(id);
            if (obra == null) return NotFound("Obra não encontrada.");
            return Ok(obra);
        }

        // POST: api/obras
        [HttpPost]
        public async Task<IActionResult> CadastrarObra([FromBody] Obra novaObra)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var obra = await _obraRepository.CadastrarObra(novaObra);
            return CreatedAtAction(nameof(GetObraPorId), new { id = obra.IdObra }, obra);
        }

        // PUT: api/obras/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> AtualizarObra(int id, [FromBody] Obra obraAtualizada)
        {
            if (id != obraAtualizada.IdObra) return BadRequest("ID da obra não confere.");

            var atualizado = await _obraRepository.AtualizarObra(obraAtualizada);
            if (!atualizado) return NotFound("Obra não encontrada para atualização.");

            return NoContent();
        }

        // DELETE: api/obras/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> ExcluirObra(int id)
        {
            var excluido = await _obraRepository.ExcluirObra(id);
            if (!excluido) return NotFound("Obra não encontrada para exclusão.");

            return NoContent();
        }
    }
}
