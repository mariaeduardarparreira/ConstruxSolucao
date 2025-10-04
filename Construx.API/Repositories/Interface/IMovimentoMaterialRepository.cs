using Construx.API.Models;

namespace Construx.API.Repositories.Interface
{
    public interface IMovimentoMaterialRepository
    {
        Task<MovimentoMaterial> RegistrarMovimento(MovimentoMaterial movimento);
        Task<IEnumerable<MovimentoMaterial>> BuscarTodosMovimentos();
        Task<MovimentoMaterial> BuscarMovimentoPorId(int id);
        Task<bool> ExcluirMovimento(int id);
    }
}
