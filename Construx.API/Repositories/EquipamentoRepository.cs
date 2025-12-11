using Construx.API.Data;
using Construx.API.Models;
using Construx.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;

namespace Construx.API.Repositories
{
    public class EquipamentoRepository : IEquipamentoRepository
    {
        private readonly ApplicationDbContext _context;

        public EquipamentoRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Equipamento>> GetTodos()
        {
            return await _context.Equipamentos.ToListAsync();
        }

        public async Task<Equipamento> GetPorId(int id)
        {
            return await _context.Equipamentos
                .Include(e => e.Manutencoes)
                .FirstOrDefaultAsync(e => e.IdEquipamento == id);
        }

        public async Task<Equipamento> Criar(Equipamento equipamento)
        {
            _context.Equipamentos.Add(equipamento);
            await _context.SaveChangesAsync();
            return equipamento;
        }

        public async Task<Equipamento> Atualizar(Equipamento equipamento)
        {
            _context.Equipamentos.Update(equipamento);
            await _context.SaveChangesAsync();
            return equipamento;
        }

        public async Task<bool> Deletar(int id)
        {
            var equip = await _context.Equipamentos.FindAsync(id);
            if (equip == null) return false;

            _context.Equipamentos.Remove(equip);
            await _context.SaveChangesAsync();
            return true;
        }

        // ======== MANUTENÇÕES =========

        public async Task<IEnumerable<Manutencao>> GetManutencoes(int idEquipamento)
        {
            return await _context.Manutencoes
                .Include(m => m.Equipamento) // carrega a navegação
                .Where(m => m.IdEquipamento == idEquipamento)
                .ToListAsync();
        }

        public async Task<Manutencao> AgendarManutencao(Manutencao manutencao)
        {
            _context.Manutencoes.Add(manutencao);
            await _context.SaveChangesAsync();

            return await _context.Manutencoes
                .Include(m => m.Equipamento)
                .FirstOrDefaultAsync(m => m.IdManut == manutencao.IdManut);
        }

        public async Task<Manutencao> RegistrarExecucao(Manutencao manutencao)
        {
            _context.Manutencoes.Update(manutencao);
            await _context.SaveChangesAsync();
            return manutencao;
        }
    }
}
