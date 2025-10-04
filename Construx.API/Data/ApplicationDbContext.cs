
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

}
