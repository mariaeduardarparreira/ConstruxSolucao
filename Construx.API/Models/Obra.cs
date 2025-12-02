using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace Construx.API.Models
{
    public class Obra
    {
        // Mapeia para ID_Obra (Chave Primária e Auto Incremento)
        [Key]
        public int IdObra { get; set; }

        // Mapeia para Nome
        [Required] // Garante que o campo não será nulo, como no seu SQL
        [MaxLength(100)]
        public string Nome { get; set; }

        // Mapeia para Localizacao
        [MaxLength(200)]
        public string Localizacao { get; set; }

        // Mapeia para Data_Inicio e Data_Fim
        public DateTime? DataInicio { get; set; }
        public DateTime? DataFim { get; set; }

        // Mapeia para Status (usaremos string, mas idealmente seria um Enum)
        [MaxLength(50)]
        public string Status { get; set; }

        // Mapeia para Orcamento (Decimal 18,2 no SQL)
        [Column(TypeName = "decimal(18, 2)")]
        public decimal Orcamento { get; set; }

        // Propriedade de Navegação (Relação com MovimentacaoMaterial)
        // O EF Core usará esta lista para buscar todas as movimentações ligadas a esta obra.
        //public ICollection<MovimentoMaterial> Movimentacoes { get; set; }
    }
}
