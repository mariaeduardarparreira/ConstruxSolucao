using Construx.API.Data;
using Construx.API.Models;
using Microsoft.EntityFrameworkCore;

namespace Construx.API.Repositories
{
    public class AlocacaoRepository : IAlocacaoRepository
    {
        private readonly ApplicationDbContext _context;
        public AlocacaoRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET ALL — COM Includes
        public async Task<List<AlocacaoProfissional>> GetAll()
        {
            return await _context.AlocacaoProfissionals
                .Include(a => a.Profissional)
                .Include(a => a.Obra)
                .ToListAsync();
        }

        // GET BY ID — COM Includes
        public async Task<AlocacaoProfissional> GetById(int id)
        {
            return await _context.AlocacaoProfissionals
                .Include(a => a.Profissional)
                .Include(a => a.Obra)
                .FirstOrDefaultAsync(a => a.IdAloc == id);
        }

        // CREATE — RECARREGA NAVIGAÇÃO
        public async Task Create(AlocacaoProfissional a)
        {
            _context.AlocacaoProfissionals.Add(a);
            await _context.SaveChangesAsync();

            // recarrega para devolver navegação
            await _context.Entry(a).Reference(x => x.Profissional).LoadAsync();
            await _context.Entry(a).Reference(x => x.Obra).LoadAsync();
        }

        // UPDATE — SEM SETVALUES (que destrói navegação)
        public async Task<bool> Update(int id, AlocacaoProfissional a)
        {
            var existing = await _context.AlocacaoProfissionals.FindAsync(id);
            if (existing == null) return false;

            existing.Funcao = a.Funcao;
            existing.DataInicio = a.DataInicio;
            existing.DataFim = a.DataFim;
            existing.Status = a.Status;
            existing.IdObra = a.IdObra;
            existing.IdProfissional = a.IdProfissional;
            existing.ValorHora = a.ValorHora;
            existing.HorasPrevistas = a.HorasPrevistas;
            existing.HorasRealizadas = a.HorasRealizadas;
            existing.Observacoes = a.Observacoes;

            await _context.SaveChangesAsync();

            return true;
        }

        // DELETE
        public async Task<bool> Delete(int id)
        {
            var existing = await _context.AlocacaoProfissionals.FindAsync(id);
            if (existing == null) return false;

            _context.AlocacaoProfissionals.Remove(existing);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}