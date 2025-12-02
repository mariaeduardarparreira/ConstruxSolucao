using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Construx.API.Models
{
    public class Material
    {
        [Key]
        public int IdMaterial { get; set; }

        [Required]
        [MaxLength(100)]
        public string Nome { get; set; }

        [MaxLength(255)]
        public string Descricao { get; set; }

        [Required]
        [MaxLength(50)]
        public string UnidadeMedida { get; set; }

        public int EstoqueMinimo { get; set; } = 0;

        public int QtdEstoque { get; set; } = 0;

        [Column(TypeName = "decimal(18, 2)")]
        public decimal Custo { get; set; } = 0;

        // Relação futura com Movimentações
        public ICollection<MovimentoMaterial> Movimentacoes { get; set; } = new List<MovimentoMaterial>();

    }
}
