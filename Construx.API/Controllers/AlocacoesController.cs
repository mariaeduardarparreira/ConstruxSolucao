using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class AlocacoesController : ControllerBase
{
    private readonly IAlocacaoRepository _repo;

    public AlocacoesController(IAlocacaoRepository repo)
    {
        _repo = repo;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var alocacoes = await _repo.GetAll();
        return Ok(alocacoes);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var alocacao = await _repo.GetById(id);
        if (alocacao == null) return NotFound();
        return Ok(alocacao);
    }

    [HttpPost]
    public async Task<IActionResult> Create(AlocacaoProfissional model)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        await _repo.Create(model);
        return CreatedAtAction(nameof(GetById), new { id = model.IdAloc }, model);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, AlocacaoProfissional model)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        if (id != model.IdAloc) return BadRequest("ID mismatch");

        var updated = await _repo.Update(id, model);
        if (!updated) return NotFound();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _repo.Delete(id);
        if (!deleted) return NotFound();
        return NoContent();
    }
}
