using Construx.API.Models;

namespace Construx.API.Repositories.Interface
{
    public interface IObraRepository
    {
        // Create
        Task<Obra> CadastrarObra(Obra novaObra);

        // Read (All)
        Task<IEnumerable<Obra>> BuscarTodasObras();

        // Read (Single)
        Task<Obra> BuscarObraPorId(int id);

        // Update
        Task<bool> AtualizarObra(Obra obraAtualizada);

        // Delete
        Task<bool> ExcluirObra(int id);
    }
}
