using Construx.API.Data;
using Microsoft.EntityFrameworkCore;
using System.Reflection;

public class RelatorioRepository : IRelatorioRepository
{
    private readonly ApplicationDbContext _db;

    public RelatorioRepository(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<List<RelatorioItemDTO>> BuscarRelatorio(RelatorioFiltroDTO filtro)
    {
        var query = _db.RelatorioView.AsQueryable();

        if (filtro.DtInicio.HasValue)
            query = query.Where(x => x.Data >= filtro.DtInicio);

        if (filtro.DtFim.HasValue)
            query = query.Where(x => x.Data <= filtro.DtFim);

        if (!string.IsNullOrEmpty(filtro.Obra))
            query = query.Where(x => x.Obra.Contains(filtro.Obra));

        if (!string.IsNullOrEmpty(filtro.Categoria))
            query = query.Where(x => x.Categoria == filtro.Categoria);

        return await query
            .Select(x => new RelatorioItemDTO
            {
                Obra = x.Obra,
                Categoria = x.Categoria,
                Descricao = x.Descricao,
                Quantidade = x.Quantidade,
                Data = x.Data
            })
            .ToListAsync();
    }

    public async Task<List<Dictionary<string, object>>> BuscarModelGenerico(string entidade)
    {
        var tipo = Assembly.GetExecutingAssembly()
            .GetTypes()
            .FirstOrDefault(t => t.Name.Equals(entidade, StringComparison.OrdinalIgnoreCase));

        if (tipo == null)
            throw new Exception($"A entidade '{entidade}' não existe.");

        var propDbSet = _db.GetType()
            .GetProperties()
            .FirstOrDefault(p =>
                p.PropertyType.IsGenericType &&
                p.PropertyType.GetGenericArguments()[0] == tipo
            );

        if (propDbSet == null)
            throw new Exception($"O DbSet para '{entidade}' não está configurado no DbContext.");

        var dbSet = propDbSet.GetValue(_db);

        var metodoToListAsync =
            typeof(EntityFrameworkQueryableExtensions)
                .GetMethods()
                .First(m =>
                    m.Name == nameof(EntityFrameworkQueryableExtensions.ToListAsync) &&
                    m.GetParameters().Length == 2
                )
                .MakeGenericMethod(tipo);

        var task = (Task)metodoToListAsync.Invoke(null, new object[] { dbSet, CancellationToken.None });
        await task.ConfigureAwait(false);

        var resultado = (IEnumerable<object>)task
            .GetType()
            .GetProperty("Result")
            .GetValue(task);

        var lista = new List<Dictionary<string, object>>();

        foreach (var item in resultado)
        {
            var dict = new Dictionary<string, object>();

            foreach (var prop in tipo.GetProperties())
            {
                if (!EhPropriedadeSimples(prop.PropertyType))
                    continue;

                var valor = prop.GetValue(item);

                dict[prop.Name] = FormatValue(valor);
            }

            lista.Add(dict);
        }

        return lista;
    }

    private bool EhPropriedadeSimples(Type tipo)
    {
        return tipo.IsPrimitive ||
               tipo == typeof(string) ||
               tipo == typeof(decimal) ||
               tipo == typeof(DateTime) ||
               tipo == typeof(bool) ||
               tipo.IsEnum ||
               Nullable.GetUnderlyingType(tipo)?.IsPrimitive == true ||
               Nullable.GetUnderlyingType(tipo) == typeof(decimal) ||
               Nullable.GetUnderlyingType(tipo) == typeof(DateTime) ||
               Nullable.GetUnderlyingType(tipo) == typeof(bool);
    }

    private object FormatValue(object valor)
    {
        if (valor == null)
            return "";

        if (valor is DateTime dt)
            return dt.ToString("dd/MM/yyyy");

        if (valor is decimal d)
            return d.ToString("N2");

        if (valor is bool b)
            return b ? "Sim" : "Não";

        return valor.ToString();
    }
}