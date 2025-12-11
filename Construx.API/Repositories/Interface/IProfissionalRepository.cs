using System.Collections.Generic;
using System.Threading.Tasks;

public interface IProfissionalRepository
{
    Task<IEnumerable<Profissional>> GetTodos();
    Task<Profissional> GetPorId(int id);
    Task<Profissional> Criar(Profissional p);
    Task<Profissional> Atualizar(Profissional p);
    Task<bool> Deletar(int id);

}
