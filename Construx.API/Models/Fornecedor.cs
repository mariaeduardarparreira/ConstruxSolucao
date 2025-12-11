using System.ComponentModel.DataAnnotations;

public class Fornecedor
{
    [Key]
    public int IdFornecedor { get; set; }

    [Required, MaxLength(100)]
    public string Nome { get; set; }

    [MaxLength(18)]
    public string CNPJ { get; set; } 

    [MaxLength(255)]
    public string ServicoMaterial { get; set; } 

    [MaxLength(100)]
    public string Contato { get; set; } 

    [MaxLength(100)]
    public string Email { get; set; }

    [MaxLength(20)]
    public string Telefone { get; set; }

    [MaxLength(255)]
    public string Endereco { get; set; }

    public bool Ativo { get; set; } = true; // Status do fornecedor
}