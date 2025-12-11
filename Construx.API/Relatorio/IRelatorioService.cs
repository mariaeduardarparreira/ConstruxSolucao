using System.Collections.Generic;
using System.Threading.Tasks;

public interface IRelatorioService
{
    // RELATÓRIO ESPECÍFICO (Baseado na View RelatorioView)

    /// <summary>
    /// Busca registros da view RelatorioView aplicando filtros.
    /// </summary>
    Task<List<RelatorioItemDTO>> BuscarRelatorio(RelatorioFiltroDTO filtro);

    /// <summary>
    /// Gera o PDF do relatório específico (RelatorioView).
    /// </summary>
    Task<byte[]> GerarPDF(List<RelatorioItemDTO> itens);

    /// <summary>
    /// Gera o arquivo CSV do relatório específico.
    /// </summary>
    Task<byte[]> GerarCSV(List<RelatorioItemDTO> itens);

    // RELATÓRIO GENÉRICO (Reflete qualquer MODEL)

    /// <summary>
    /// Obtém dinamicamente os registros de qualquer entidade do sistema.
    /// </summary>
    Task<List<Dictionary<string, object>>> BuscarModeloGenerico(string entidade);

    /// <summary>
    /// Gera um PDF genérico com base no dicionário retornado.
    /// </summary>
    Task<byte[]> GerarPDFGenerico(List<Dictionary<string, object>> itens, string titulo);

    /// <summary>
    /// Gera CSV genérico para qualquer Model.
    /// </summary>
    Task<byte[]> GerarCSVGenerico(List<Dictionary<string, object>> itens);
}
