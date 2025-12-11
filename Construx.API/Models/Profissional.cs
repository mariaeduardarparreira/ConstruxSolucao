using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

public class Profissional
{
    [Key]
    public int IdProfissional { get; set; }

    [Required, MaxLength(100)]
    public string Nome { get; set; }

    [MaxLength(50)]
    public string Cargo { get; set; }

    [MaxLength(14)]
    public string CPF { get; set; }  

    [MaxLength(100)]
    public string Email { get; set; }

    [MaxLength(20)]
    public string Telefone { get; set; }

    public DateTime DataContratacao { get; set; }  

    public bool Ativo { get; set; } = true;

    [JsonIgnore]
    public ICollection<AlocacaoProfissional> Alocacoes { get; set; } = new List<AlocacaoProfissional>();
}