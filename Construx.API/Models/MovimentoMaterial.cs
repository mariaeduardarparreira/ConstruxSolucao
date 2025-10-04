using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Construx.API.Models
{
    public class MovimentoMaterial
    {
        [Key]
        public int IdMovimento { get; set; }

        [Required]
        [MaxLength(10)]
        public string Tipo { get; set; } // "Entrada" ou "Saida"

        [Required]
        public int Quantidade { get; set; }

        public DateTime Data { get; set; } = DateTime.Now;

        [MaxLength(255)]
        public string Observacao { get; set; }

        // 🔗 FK para Material
        public int IdMaterial { get; set; }
        public Material Material { get; set; }

        // 🔗 FK para Obra
        public int IdObra { get; set; }
        public Obra Obra { get; set; }

        // 🔗 Futuro: FK para Usuario (quem registrou)
        // public int IdUsuario { get; set; }
        // public Usuario Usuario { get; set; }
    }
}
