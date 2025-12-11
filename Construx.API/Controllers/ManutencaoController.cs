using Construx.API.Models;
using Construx.API.Repositories;
using Construx.API.Repositories.Interface;
using Microsoft.AspNetCore.Mvc;
using System.Linq;

namespace Construx.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ManutencaoController : ControllerBase
    {
        private readonly IEquipamentoRepository _repo;

        public ManutencaoController(IEquipamentoRepository repo)
        {
            _repo = repo;
        }

        // POST /api/Manutencao (criar nova manutenção)
        [HttpPost]
        public async Task<IActionResult> Agendar([FromBody] Manutencao m)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var novo = await _repo.AgendarManutencao(m);
            return Ok(novo);
        }

        // PUT /api/Manutencao/{id} (atualizar manutenção)
        [HttpPut("{id}")]
        public async Task<IActionResult> RegistrarExecucao(int id, [FromBody] Manutencao m)
        {
            if (id != m.IdManut)
                return BadRequest("Id informado não confere com o objeto.");

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var atualizado = await _repo.RegistrarExecucao(m);
            return Ok(atualizado);
        }

        // GET /api/Manutencao?IdEquipamento=1 (listar manutenções de um equipamento)
        [HttpGet]
        public async Task<IActionResult> GetPorEquipamento([FromQuery] int IdEquipamento)
        {
            if (IdEquipamento <= 0)
                return BadRequest("IdEquipamento inválido.");

            var manutencoes = await _repo.GetManutencoes(IdEquipamento);

            if (manutencoes == null || !manutencoes.Any())
                return NotFound("Nenhuma manutenção encontrada para este equipamento.");

            var listaDto = manutencoes.Select(m => new
            {
                m.IdManut,
                m.Tipo,
                m.DataAgendada,
                m.DataExecucao,
                m.Custo,
                m.Observacao,
                m.IdEquipamento
            });

            return Ok(listaDto);
        }
    }
}