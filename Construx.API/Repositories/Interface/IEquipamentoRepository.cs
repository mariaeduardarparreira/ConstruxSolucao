using Construx.API.Models;

namespace Construx.API.Repositories
{
    public interface IEquipamentoRepository
    {
        // Equipamentos
        Task<IEnumerable<Equipamento>> GetTodos();
        Task<Equipamento> GetPorId(int id);
        Task<Equipamento> Criar(Equipamento equipamento);
        Task<Equipamento> Atualizar(Equipamento equipamento);
        Task<bool> Deletar(int id);

        // Manutenções
        Task<IEnumerable<Manutencao>> GetManutencoes(int idEquipamento);
        Task<Manutencao> AgendarManutencao(Manutencao manutencao);
        Task<Manutencao> RegistrarExecucao(Manutencao manutencao);
    }
}
