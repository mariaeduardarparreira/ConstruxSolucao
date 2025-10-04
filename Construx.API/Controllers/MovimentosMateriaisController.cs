using Construx.API.Models;
using Construx.API.Repositories.Interface;
using Microsoft.AspNetCore.Mvc;

namespace Construx.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MovimentosMateriaisController : ControllerBase
    {
        private readonly IMovimentoMaterialRepository _repository;

        public MovimentosMateriaisController(IMovimentoMaterialRepository repository)
        {
            _repository = repository;
        }

        [HttpGet]
        public async Task<IActionResult> GetTodos()
        {
            var movimentos = await _repository.BuscarTodosMovimentos();
            return Ok(movimentos);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetPorId(int id)
        {
            var movimento = await _repository.BuscarMovimentoPorId(id);
            if (movimento == null) return NotFound("Movimento não encontrado.");
            return Ok(movimento);
        }

        [HttpPost]
        public async Task<IActionResult> Registrar([FromBody] MovimentoMaterial movimento)
        {
            try
            {
                var novo = await _repository.RegistrarMovimento(movimento);
                return CreatedAtAction(nameof(GetPorId), new { id = novo.IdMovimento }, novo);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Excluir(int id)
        {
            var excluido = await _repository.ExcluirMovimento(id);
            if (!excluido) return NotFound("Movimento não encontrado.");
            return NoContent();
        }
    }
}
