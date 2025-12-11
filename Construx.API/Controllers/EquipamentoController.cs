using Construx.API.Models;
using Construx.API.Repositories;
using Construx.API.Repositories.Interface;
using Microsoft.AspNetCore.Mvc;

namespace Construx.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EquipamentoController : ControllerBase
    {
        private readonly IEquipamentoRepository _repo;

        public EquipamentoController(IEquipamentoRepository repo)
        {
            _repo = repo;
        }

        [HttpGet]
        public async Task<IActionResult> GetTodos()
        {
            return Ok(await _repo.GetTodos());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetPorId(int id)
        {
            var item = await _repo.GetPorId(id);
            return item == null ? NotFound() : Ok(item);
        }

        [HttpPost]
        public async Task<IActionResult> Criar([FromBody] Equipamento equipamento)
        {
            var novo = await _repo.Criar(equipamento);
            return CreatedAtAction(nameof(GetPorId), new { id = novo.IdEquipamento }, novo);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Atualizar(int id, [FromBody] Equipamento equipamento)
        {
            if (id != equipamento.IdEquipamento) return BadRequest();

            var atualizado = await _repo.Atualizar(equipamento);
            return Ok(atualizado);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Deletar(int id)
        {
            return await _repo.Deletar(id)
                ? Ok()
                : NotFound();
        }

        // ================== MANUTENÇÕES =====================

        [HttpGet("{idEquipamento}/manutencoes")]
        public async Task<IActionResult> GetManutencoes(int idEquipamento)
        {
            return Ok(await _repo.GetManutencoes(idEquipamento));
        }
    }
}
