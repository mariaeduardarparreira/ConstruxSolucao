// Program.cs
using Construx.API.Data;
using Construx.API.Repositories;
using Construx.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// ===========================================
// CONFIGURAÇÃO DOS SERVIÇOS
// ===========================================

// 1. Serviço do DBContext (Agora deve funcionar com os pacotes instalados!)
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Serviço do Repositório (Injeção de Dependência)
builder.Services.AddScoped<IObraRepository, ObraRepository>();
builder.Services.AddScoped<IMaterialRepository, MaterialRepository>();
builder.Services.AddScoped<IMovimentoMaterialRepository, MovimentoMaterialRepository>();


// Adiciona suporte a Controllers e Swagger
builder.Services.AddControllersWithViews().AddRazorRuntimeCompilation();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


var app = builder.Build();

// ===========================================
// MIDDLEWARES (Como a requisição é processada)
// ===========================================

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers(); // Mapeia todos os seus Controllers (como o ObrasController)

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();