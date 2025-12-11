public interface IAlocacaoRepository
{
    Task<List<AlocacaoProfissional>> GetAll();
    Task<AlocacaoProfissional> GetById(int id);
    Task Create(AlocacaoProfissional a);
    Task<bool> Update(int id, AlocacaoProfissional a);
    Task<bool> Delete(int id);
}