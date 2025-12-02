using Construx.API.Data;
using Construx.API.Models;
using Construx.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;

namespace Construx.API.Repositories
{
    public class MovimentoMaterialRepository : IMovimentoMaterialRepository
    {
        private readonly ApplicationDbContext _context;

        public MovimentoMaterialRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<MovimentoMaterial> RegistrarMovimento(MovimentoMaterial movimento)
        {
            // Se for saída, verificar estoque
            var material = await _context.Materiais.FindAsync(movimento.IdMaterial);
            if (material == null) throw new Exception("Material não encontrado.");

            if (movimento.Tipo == "Saida" && material.QtdEstoque < movimento.Quantidade)
                throw new Exception("Estoque insuficiente para saída.");

            // Atualizar estoque
            if (movimento.Tipo == "Entrada")
                material.QtdEstoque += movimento.Quantidade;
            else if (movimento.Tipo == "Saida")
                material.QtdEstoque -= movimento.Quantidade;

            _context.MovimentosMateriais.Add(movimento);
            await _context.SaveChangesAsync();
            return movimento;
        }

        public async Task<IEnumerable<MovimentoMaterial>> BuscarTodosMovimentos()
        {
            return await _context.MovimentosMateriais
                                 .Include(m => m.IdMaterial)
                                 .Include(m => m.IdObra)
                                 .ToListAsync();
        }

        public async Task<MovimentoMaterial> BuscarMovimentoPorId(int id)
        {
            return await _context.MovimentosMateriais
                                 .Include(m => m.IdMaterial)
                                 .Include(m => m.IdObra)
                                 .FirstOrDefaultAsync(m => m.IdMovimento == id);
        }

        public async Task<bool> ExcluirMovimento(int id)
        {
            var existente = await _context.MovimentosMateriais.FindAsync(id);
            if (existente == null) return false;

            _context.MovimentosMateriais.Remove(existente);
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
