using Construx.API.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

public class ProfissionalRepository : IProfissionalRepository
{
    private readonly ApplicationDbContext _ctx;
    public ProfissionalRepository(ApplicationDbContext ctx) { _ctx = ctx; }

    public async Task<Profissional> Criar(Profissional p)
    {
        _ctx.Profissionais.Add(p);
        await _ctx.SaveChangesAsync();
        return p;
    }

    public async Task<bool> Deletar(int id)
    {
        var e = await _ctx.Profissionais.FindAsync(id);
        if (e == null) return false;
        _ctx.Profissionais.Remove(e);
        await _ctx.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<Profissional>> GetTodos()
        => await _ctx.Profissionais.AsNoTracking().ToListAsync();

    public async Task<Profissional> GetPorId(int id)
        => await _ctx.Profissionais
            .Include(p => p.Alocacoes)
            .FirstOrDefaultAsync(x => x.IdProfissional == id);

    public async Task<Profissional> Atualizar(Profissional p)
    {
        _ctx.Profissionais.Update(p);
        await _ctx.SaveChangesAsync();
        return p;
    }
}
