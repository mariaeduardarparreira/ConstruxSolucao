using Construx.API.Data;
using Construx.API.Models;
using Construx.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;

namespace Construx.API.Repositories
{
    public class ObraRepository : IObraRepository
    {
        private readonly ApplicationDbContext _context;

        // Injeção de Dependência do contexto de DB
        public ObraRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // CREATE: Cadastra uma nova Obra no banco de dados
        public async Task<Obra> CadastrarObra(Obra novaObra)
        {
            _context.Obras.Add(novaObra);
            await _context.SaveChangesAsync(); // Executa o INSERT
            return novaObra;
        }

        // READ (Single): Busca uma Obra por ID
        public async Task<Obra> BuscarObraPorId(int id)
        {
            // Encontra o registro pela Chave Primária
            return await _context.Obras.FindAsync(id);
        }

        // READ (All): Retorna todas as Obras
        public async Task<IEnumerable<Obra>> BuscarTodasObras()
        {
            // Retorna todos os registros da tabela Obra
            return await _context.Obras.ToListAsync();
        }

        // UPDATE: Atualiza uma Obra existente
        public async Task<bool> AtualizarObra(Obra obraAtualizada)
        {
            // 1. Busca a obra existente pelo ID
            var obraExistente = await _context.Obras.FindAsync(obraAtualizada.IdObra);

            if (obraExistente == null)
            {
                return false; // Não encontrou para atualizar
            }

            // 2. Atualiza as propriedades manualmente
            obraExistente.Nome = obraAtualizada.Nome;
            obraExistente.Localizacao = obraAtualizada.Localizacao;
            obraExistente.DataInicio = obraAtualizada.DataInicio;
            obraExistente.DataFim = obraAtualizada.DataFim;
            obraExistente.Status = obraAtualizada.Status;
            obraExistente.Orcamento = obraAtualizada.Orcamento;

            // 3. Marca a entidade como modificada
            _context.Obras.Update(obraExistente);

            // 4. Salva as mudanças no banco. Retorna true se houver linhas afetadas
            return await _context.SaveChangesAsync() > 0;
        }

        // DELETE: Exclui uma Obra pelo ID
        public async Task<bool> ExcluirObra(int id)
        {
            var obraParaExcluir = await _context.Obras.FindAsync(id);

            if (obraParaExcluir == null)
            {
                return false; // Não encontrou para excluir
            }

            // Remove a entidade
            _context.Obras.Remove(obraParaExcluir);

            // Salva as mudanças no banco. Retorna true se houver linhas afetadas
            return await _context.SaveChangesAsync() > 0;
        }
    }
}
