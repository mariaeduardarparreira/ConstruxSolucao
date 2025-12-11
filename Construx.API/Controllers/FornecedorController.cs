using Microsoft.AspNetCore.Mvc;

[Route("api/[controller]")]
[ApiController]
public class FornecedorController : ControllerBase
{
    private readonly IFornecedorRepository _repo;
    public FornecedorController(IFornecedorRepository repo) { _repo = repo; }

    [HttpGet]
    public async Task<IActionResult> GetTodos() => Ok(await _repo.GetTodos());

    [HttpGet("{id}")]
    public async Task<IActionResult> GetPorId(int id)
    {
        var item = await _repo.GetPorId(id);
        return item == null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] Fornecedor f)
    {
        var novo = await _repo.Criar(f);
        return CreatedAtAction(nameof(GetPorId), new { id = novo.IdFornecedor }, novo);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Atualizar(int id, [FromBody] Fornecedor f)
    {
        if (id != f.IdFornecedor) return BadRequest();
        var atualizado = await _repo.Atualizar(f);
        return Ok(atualizado);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Deletar(int id)
        => await _repo.Deletar(id) ? Ok() : NotFound();
}
