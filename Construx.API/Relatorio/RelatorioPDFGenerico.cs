using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using System.Globalization;
using Construx.API.Services;

public class RelatorioPDFGenerico : IDocument
{
    private readonly List<Dictionary<string, object>> Itens;
    private readonly string Titulo;
    private readonly string entidade;
    private readonly Dictionary<string, string> Labels;

    private readonly string LogoPath = "wwwroot/images/cx-logo.png";

    public RelatorioPDFGenerico(List<Dictionary<string, object>> itens, string entidade)
    {
        this.entidade = entidade;
        Labels = RelatorioLabels.Labels.ContainsKey(entidade)
            ? RelatorioLabels.Labels[entidade]
            : new Dictionary<string, string>();

        Itens = Normalizar(itens);
        Titulo = entidade;
    }

    public DocumentMetadata GetMetadata() => DocumentMetadata.Default;

    public void Compose(IDocumentContainer container)
    {
        container.Page(page =>
        {
            page.Margin(40);

            page.Header().Element(ComposeHeader);
            page.Content().PaddingVertical(10).Element(ComposeTable);

            page.Footer().AlignCenter().Text(x =>
            {
                x.Span("Página ").SemiBold();
                x.CurrentPageNumber();
                x.Span(" de ");
                x.TotalPages();
            });
        });
    }

    private void ComposeHeader(IContainer container)
    {
        container.Row(row =>
        {
            row.ConstantItem(70).Height(70).Image(LogoPath);

            row.RelativeItem().Column(col =>
            {
                col.Item().Text("ConstructX")
                    .FontSize(16).SemiBold().FontColor("#1E9E6A");

                col.Item().Text($"Relatório de {Titulo}")
                    .FontSize(22).Bold().FontColor("#0D4B3E");

                col.Item()
                    .PaddingTop(4)
                    .BorderBottom(2)
                    .BorderColor("#1E9E6A");
            });
        });
    }

    private List<Dictionary<string, object>> Normalizar(List<Dictionary<string, object>> itens)
    {
        var lista = new List<Dictionary<string, object>>();

        foreach (var item in itens)
        {
            var dict = new Dictionary<string, object>();

            foreach (var kv in item)
            {
                string prop = kv.Key;
                object val = kv.Value;

                if (val is System.Collections.IEnumerable && !(val is string))
                    continue;

                string label = Labels.ContainsKey(prop) ? Labels[prop] : prop;

                if (val == null)
                {
                    dict[label] = "";
                }
                else if (val is DateTime dt)
                {
                    dict[label] = dt.ToString("dd/MM/yyyy");
                }
                else if (val is decimal dec)
                {
                    dict[label] = dec.ToString("N2", new CultureInfo("pt-BR"));
                }
                else if (val is double d)
                {
                    dict[label] = d.ToString("N2", new CultureInfo("pt-BR"));
                }
                else if (val is bool b)
                {
                    dict[label] = b ? "Sim" : "Não";
                }
                else
                {
                    dict[label] = val.ToString();
                }
            }

            lista.Add(dict);
        }

        return lista;
    }

    private void ComposeTable(IContainer container)
    {
        if (Itens.Count == 0)
        {
            container.Text("Nenhum dado encontrado.").FontSize(14).Italic();
            return;
        }

        var headers = Itens[0].Keys.ToList();

        container.Table(table =>
        {
            table.ColumnsDefinition(c =>
            {
                foreach (var _ in headers)
                    c.RelativeColumn();
            });

            table.Header(h =>
            {
                foreach (var head in headers)
                {
                    h.Cell().Element(HeaderStyle)
                        .Text(text =>
                        {
                            text.Span(head)
                                .FontSize(10)
                                .SemiBold()
                                .FontColor("#FFFFFF");
                        });
                }
            });

            foreach (var row in Itens)
            {
                foreach (var head in headers)
                {
                    row.TryGetValue(head, out var val);

                    table.Cell().Element(RowStyle).Text(text =>
                    {
                        text.Span(val?.ToString() ?? "")
                            .FontSize(9);
                    });
                }
            }
        });
    }

    // Estilos (sem chamadas de texto aqui!)
    private static IContainer HeaderStyle(IContainer c) =>
        c.Background("#1E9E6A")
         .PaddingVertical(6)
         .PaddingHorizontal(4)
         .BorderBottom(1)
         .BorderColor("#145E45");

    private static IContainer RowStyle(IContainer c) =>
        c.Padding(4)
         .BorderBottom(1)
         .BorderColor("#CCCCCC");
}
