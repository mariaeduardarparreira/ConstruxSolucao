using Construx.API.Models;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

public class Equipamento
{
    [Key]
    public int IdEquipamento { get; set; }

    [Required]
    [MaxLength(100)]
    public string Nome { get; set; }

    [MaxLength(50)]
    public string Tipo { get; set; }

    [MaxLength(50)]
    public string Status { get; set; }

    public int? LocalizacaoAtual { get; set; }

    [ForeignKey("LocalizacaoAtual")]
    [JsonIgnore]
    public Obra? Obra { get; set; }

    public ICollection<Manutencao> Manutencoes { get; set; } = new List<Manutencao>();
}
