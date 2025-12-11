using System.Collections.Generic;
using System.Threading.Tasks;

public interface IRelatorioRepository
{
    // RELATÓRIO ESPECÍFICO (VIEW RelatorioView)

    /// <summary>
    /// Retorna os itens da view RelatorioView aplicando filtros.
    /// Esse relatório é usado para materiais, equipamentos,
    /// fornecedores etc. consolidados.
    /// </summary>
    Task<List<RelatorioItemDTO>> BuscarRelatorio(RelatorioFiltroDTO filtro);

    // RELATÓRIO GENÉRICO (para qualquer MODEL via reflexão)

    /// <summary>
    /// Obtém dinamicamente todos os registros de uma entidade do sistema.
    /// Permite que qualquer tabela do banco seja convertida em relatório.
    /// </summary>
    Task<List<Dictionary<string, object>>> BuscarModelGenerico(string entidade);
}
