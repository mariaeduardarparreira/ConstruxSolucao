using System.Collections.Generic;
using System.Threading.Tasks;

public interface IFornecedorRepository
{
    Task<IEnumerable<Fornecedor>> GetTodos();
    Task<Fornecedor> GetPorId(int id);
    Task<Fornecedor> Criar(Fornecedor f);
    Task<Fornecedor> Atualizar(Fornecedor f);
    Task<bool> Deletar(int id);
}
