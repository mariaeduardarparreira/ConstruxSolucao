using Microsoft.AspNetCore.Mvc;

[Route("api/[controller]")]
[ApiController]
public class ProfissionalController : ControllerBase
{
    private readonly IProfissionalRepository _repo;
    public ProfissionalController(IProfissionalRepository repo) { _repo = repo; }

    [HttpGet]
    public async Task<IActionResult> GetTodos() => Ok(await _repo.GetTodos());

    [HttpGet("{id}")]
    public async Task<IActionResult> GetPorId(int id)
    {
        var item = await _repo.GetPorId(id);
        return item == null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] Profissional p)
    {
        var novo = await _repo.Criar(p);
        return CreatedAtAction(nameof(GetPorId), new { id = novo.IdProfissional }, novo);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Atualizar(int id, [FromBody] Profissional p)
    {
        if (id != p.IdProfissional) return BadRequest();
        var atualizado = await _repo.Atualizar(p);
        return Ok(atualizado);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Deletar(int id)
        => await _repo.Deletar(id) ? Ok() : NotFound();
}
