using Construx.API.Models;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

public class AlocacaoProfissional
{
    [Key]
    public int IdAloc { get; set; }

    [MaxLength(100)]
    public string Funcao { get; set; } 

    public DateTime? DataInicio { get; set; }
    public DateTime? DataFim { get; set; }

    [Required]
    public int IdObra { get; set; }
    [ForeignKey("IdObra")]
    public Obra? Obra { get; set; }

    [Required]
    public int IdProfissional { get; set; }
    [ForeignKey("IdProfissional")]
    public Profissional? Profissional { get; set; }

    [MaxLength(50)]
    public string Status { get; set; } = "Ativo";

    public decimal? ValorHora { get; set; }

    public int? HorasPrevistas { get; set; }

    public int? HorasRealizadas { get; set; }

    [MaxLength(255)]
    public string Observacoes { get; set; }
}