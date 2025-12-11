using System.Collections.Generic;

namespace Construx.API.Services
{
   
    public static class RelatorioLabels
    {
        public static readonly Dictionary<string, Dictionary<string, string>> Labels =
            new Dictionary<string, Dictionary<string, string>>
            {
            {
                "Material", new Dictionary<string, string>
                {
                    { "IdMaterial", "ID do Material" },
                    { "Nome", "Nome" },
                    { "Descricao", "Descrição" },
                    { "UnidadeMedida", "Unidade de Medida" },
                    { "EstoqueMinimo", "Estoque Mínimo" },
                    { "QtdEstoque", "Quantidade em Estoque" },
                    { "Custo", "Custo (R$)" },
                    { "MovimentacoesCount", "Movimentações" }
                }
            },
            {
                "Equipamento", new Dictionary<string, string>
                {
                    { "IdEquipamento", "ID do Equipamento" },
                    { "Nome", "Nome" },
                    { "Descricao", "Descrição" },
                    { "Quantidade", "Quantidade" },
                    { "ValorUnitario", "Valor Unitário" },
                    { "Status", "Status" }
                }
            },
            {
                "Fornecedor", new Dictionary<string, string>
                {
                    { "IdFornecedor", "ID do Fornecedor" },
                    { "Nome", "Nome" },
                    { "Email", "E-mail" },
                    { "Telefone", "Telefone" },
                    { "CNPJ", "CNPJ" }
                }
            },
            {
                "Manutencao", new Dictionary<string, string>
                {
                    { "IdManut", "ID da Manutenção" },
                    { "DataAgendada", "Data Agendada" },
                    { "DataExecucao", "Data de Execução" },
                    { "Descricao", "Descrição" },
                    { "Status", "Status" },
                    { "IdEquipamento", "ID do Equipamento" }
                }
            },
            {
                "MovimentoMaterial", new Dictionary<string, string>
                {
                    { "IdMov", "ID do Movimento" },
                    { "IdMaterial", "ID do Material" },
                    { "Tipo", "Tipo" },
                    { "Quantidade", "Quantidade" },
                    { "Data", "Data" },
                    { "Observacao", "Observação" }
                }
            },
            {
                "Obra", new Dictionary<string, string>
                {
                    { "IdObra", "ID da Obra" },
                    { "Nome", "Nome" },
                    { "Localizacao", "Localização" },
                    { "DataInicio", "Data de Início" },
                    { "DataFim", "Data de Término" },
                    { "Orcamento", "Orçamento (R$)" },
                    { "Status", "Status" }
                }
            },
            {
                "Profissional", new Dictionary<string, string>
                {
                    { "IdProfissional", "ID do Profissional" },
                    { "Nome", "Nome" },
                    { "Cargo", "Cargo" },
                    { "CPF", "CPF" },
                    { "Email", "E-mail" },
                    { "Telefone", "Telefone" },
                    { "DataContratacao", "Data de Contratação" },
                    { "Ativo", "Ativo" }
                }
            },
            {
                "AlocacaoProfissional", new Dictionary<string, string>
                {
                    { "IdAloc", "ID da Alocação" },
                    { "IdProfissional", "ID do Profissional" },
                    { "IdObra", "ID da Obra" },
                    { "Funcao", "Função / Departamento" },
                    { "DataInicio", "Data de Início" },
                    { "DataFim", "Data de Término" },
                    { "Status", "Status" },
                    { "ValorHora", "Valor/Hora (R$)" },
                    { "HorasPrevistas", "Horas Previstas" },
                    { "HorasRealizadas", "Horas Realizadas" },
                    { "Observacoes", "Observações" }
                }
            },
            };
    }
}
