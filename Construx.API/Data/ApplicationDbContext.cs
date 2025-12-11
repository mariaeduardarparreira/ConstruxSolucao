
using Construx.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;

namespace Construx.API.Data;
public class ApplicationDbContext : DbContext
{
    // Construtor para injeção de dependência
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Obra> Obras { get; set; }

    public DbSet<Material> Materiais { get; set; }

    public DbSet<MovimentoMaterial> MovimentosMateriais { get; set; }

    public DbSet<Equipamento> Equipamentos { get; set; }

    public DbSet<Manutencao> Manutencoes { get; set; }

    public DbSet<Profissional> Profissionais { get; set; }

    public DbSet<AlocacaoProfissional> AlocacaoProfissionals { get; set; }

    public DbSet<Fornecedor> Fornecedores { get; set; }

    public DbSet<RelatorioView> RelatorioView { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // marca a entidade RelatorioView como keyless
        modelBuilder.Entity<RelatorioView>().HasNoKey();
    }
}
