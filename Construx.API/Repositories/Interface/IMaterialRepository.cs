using Construx.API.Models;

namespace Construx.API.Repositories.Interface
{
    public interface IMaterialRepository
    {
        Task<Material> CadastrarMaterial(Material novoMaterial);
        Task<IEnumerable<Material>> BuscarTodosMateriais();
        Task<Material> BuscarMaterialPorId(int id);
        Task<bool> AtualizarMaterial(Material materialAtualizado);
        Task<bool> ExcluirMaterial(int id);
    }
}
