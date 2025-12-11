using System;
using Microsoft.EntityFrameworkCore;

namespace Construx.API.Models
{
    [Keyless] // indica que não tem chave primária
    public class RelatorioView
    {
        public string Obra { get; set; }
        public string Categoria { get; set; }
        public string Descricao { get; set; }
        public int Quantidade { get; set; }
        public DateTime Data { get; set; }
    }
}