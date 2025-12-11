using Construx.API.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

public class FornecedorRepository : IFornecedorRepository
{
    private readonly ApplicationDbContext _ctx;
    public FornecedorRepository(ApplicationDbContext ctx) { _ctx = ctx; }

    public async Task<Fornecedor> Criar(Fornecedor f)
    {
        _ctx.Fornecedores.Add(f);
        await _ctx.SaveChangesAsync();
        return f;
    }

    public async Task<bool> Deletar(int id)
    {
        var e = await _ctx.Fornecedores.FindAsync(id);
        if (e == null) return false;
        _ctx.Fornecedores.Remove(e);
        await _ctx.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<Fornecedor>> GetTodos()
        => await _ctx.Fornecedores.AsNoTracking().ToListAsync();

    public async Task<Fornecedor> GetPorId(int id)
        => await _ctx.Fornecedores.FindAsync(id);

    public async Task<Fornecedor> Atualizar(Fornecedor f)
    {
        _ctx.Fornecedores.Update(f);
        await _ctx.SaveChangesAsync();
        return f;
    }
}
