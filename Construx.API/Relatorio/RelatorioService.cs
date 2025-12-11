using QuestPDF.Fluent;
using QuestPDF.Infrastructure;
using QuestPDF.Helpers;
using System.Text;
using Construx.API.Services; 

public class RelatorioService : IRelatorioService
{
    private readonly IRelatorioRepository _repo;

    public RelatorioService(IRelatorioRepository repo)
    {
        _repo = repo;
    }


    public async Task<List<RelatorioItemDTO>> BuscarRelatorio(RelatorioFiltroDTO filtro)
        => await _repo.BuscarRelatorio(filtro);

    public async Task<byte[]> GerarCSV(List<RelatorioItemDTO> itens)
    {
        var sb = new StringBuilder();
        sb.AppendLine("Obra;Categoria;Descrição;Quantidade;Data");

        foreach (var i in itens)
            sb.AppendLine($"{i.Obra};{i.Categoria};{i.Descricao};{i.Quantidade};{i.Data:dd/MM/yyyy}");

        return Encoding.UTF8.GetBytes(sb.ToString());
    }

    public async Task<byte[]> GerarPDF(List<RelatorioItemDTO> itens)
    {

        var dictList = itens.Select(i => new Dictionary<string, object>
        {
            ["Obra"] = i.Obra,
            ["Categoria"] = i.Categoria,
            ["Descricao"] = i.Descricao,
            ["Quantidade"] = i.Quantidade,
            ["Data"] = i.Data.ToString("dd/MM/yyyy")
        }).ToList();

        var doc = new RelatorioPDFGenerico(dictList, "Relatório");
        return doc.GeneratePdf();
    }


    public async Task<List<Dictionary<string, object>>> BuscarModeloGenerico(string entidade)
    {
        return await _repo.BuscarModelGenerico(entidade);
    }

    public async Task<byte[]> GerarCSVGenerico(List<Dictionary<string, object>> itens)
    {
        if (itens == null || itens.Count == 0)
            return Encoding.UTF8.GetBytes("Nenhum dado encontrado.");

        var sb = new StringBuilder();

        var headers = itens[0].Keys;
        sb.AppendLine(string.Join(";", headers));

        foreach (var item in itens)
            sb.AppendLine(string.Join(";", item.Values.Select(v => v?.ToString())));

        return Encoding.UTF8.GetBytes(sb.ToString());
    }

    public async Task<byte[]> GerarPDFGenerico(List<Dictionary<string, object>> itens, string titulo)
    {
        if (itens == null || itens.Count == 0)
        {
            var empty = new RelatorioPDFGenerico(new List<Dictionary<string, object>>(), titulo);
            return empty.GeneratePdf();
        }

        var entidade = titulo;

        if (RelatorioLabels.Labels.TryGetValue(entidade, out var labels))
        {
            var itensFormatados = new List<Dictionary<string, object>>();

            foreach (var linha in itens)
            {
                var novo = new Dictionary<string, object>();

                foreach (var kv in linha)
                {
                    var label = labels.ContainsKey(kv.Key) ? labels[kv.Key] : kv.Key;
                    novo[label] = kv.Value;
                }

                itensFormatados.Add(novo);
            }

            var doc = new RelatorioPDFGenerico(itensFormatados, titulo);
            return doc.GeneratePdf();
        }
        else
        {
            var doc = new RelatorioPDFGenerico(itens, titulo);
            return doc.GeneratePdf();
        }
    }
}
