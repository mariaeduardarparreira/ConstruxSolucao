using Construx.API.Models;
using Construx.API.Repositories.Interface;
using Microsoft.AspNetCore.Mvc;

namespace Construx.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MateriaisController : ControllerBase
    {
        private readonly IMaterialRepository _materialRepository;

        public MateriaisController(IMaterialRepository materialRepository)
        {
            _materialRepository = materialRepository;
        }

        [HttpGet]
        public async Task<IActionResult> GetTodos()
        {
            var materiais = await _materialRepository.BuscarTodosMateriais();
            return Ok(materiais);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetPorId(int id)
        {
            var material = await _materialRepository.BuscarMaterialPorId(id);
            if (material == null) return NotFound("Material não encontrado.");
            return Ok(material);
        }

        [HttpPost]
        public async Task<IActionResult> Cadastrar([FromBody] Material novoMaterial)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var material = await _materialRepository.CadastrarMaterial(novoMaterial);
            return CreatedAtAction(nameof(GetPorId), new { id = material.IdMaterial }, material);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Atualizar(int id, [FromBody] Material materialAtualizado)
        {
            if (id != materialAtualizado.IdMaterial) return BadRequest("ID não confere.");

            var atualizado = await _materialRepository.AtualizarMaterial(materialAtualizado);
            if (!atualizado) return NotFound("Material não encontrado.");
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Excluir(int id)
        {
            var excluido = await _materialRepository.ExcluirMaterial(id);
            if (!excluido) return NotFound("Material não encontrado.");
            return NoContent();
        }
    }
}
