using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

public class Manutencao
{
    [Key]
    public int IdManut { get; set; }

    [Required]
    [MaxLength(50)]
    public string Tipo { get; set; }

    public DateTime? DataAgendada { get; set; }

    public DateTime DataExecucao { get; set; } = DateTime.Now;

    [Column(TypeName = "decimal(18,2)")]
    public decimal? Custo { get; set; }

    [MaxLength(255)]
    public string Observacao { get; set; }

    // FK
    [Required]
    public int IdEquipamento { get; set; }

    [ForeignKey("IdEquipamento")]
    [JsonIgnore]
    public Equipamento? Equipamento { get; set; }
}
