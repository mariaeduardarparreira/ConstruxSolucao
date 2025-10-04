using Construx.API.Data;
using Construx.API.Models;
using Construx.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;

namespace Construx.API.Repositories
{
    public class MaterialRepository : IMaterialRepository
    {
        private readonly ApplicationDbContext _context;

        public MaterialRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<Material> CadastrarMaterial(Material novoMaterial)
        {
            _context.Materiais.Add(novoMaterial);
            await _context.SaveChangesAsync();
            return novoMaterial;
        }

        public async Task<IEnumerable<Material>> BuscarTodosMateriais()
        {
            return await _context.Materiais.ToListAsync();
        }

        public async Task<Material> BuscarMaterialPorId(int id)
        {
            return await _context.Materiais.FindAsync(id);
        }

        public async Task<bool> AtualizarMaterial(Material materialAtualizado)
        {
            var existente = await _context.Materiais.FindAsync(materialAtualizado.IdMaterial);
            if (existente == null) return false;

            existente.Nome = materialAtualizado.Nome;
            existente.Descricao = materialAtualizado.Descricao;
            existente.UnidadeMedida = materialAtualizado.UnidadeMedida;
            existente.EstoqueMinimo = materialAtualizado.EstoqueMinimo;
            existente.QtdEstoque = materialAtualizado.QtdEstoque;
            existente.Custo = materialAtualizado.Custo;

            _context.Materiais.Update(existente);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> ExcluirMaterial(int id)
        {
            var existente = await _context.Materiais.FindAsync(id);
            if (existente == null) return false;

            _context.Materiais.Remove(existente);
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
