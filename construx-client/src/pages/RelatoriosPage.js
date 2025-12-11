import React, { useEffect, useState } from "react";
import { saveAs } from "file-saver";
import {
  getModel,
  exportModelCSV,
  exportModelPDF,
} from "../services/api";

const categorias = [
  "Materiais",
  "Equipamentos",
  "Profissionais",
  "Fornecedores",
  "AlocacaoProfissional",
];

// MAPA: categoria (label) -> entity name (classe/DbSet)
const entidadeMap = {
  Materiais: "Material",
  Equipamentos: "Equipamento",
  Profissionais: "Profissional",
  Fornecedores: "Fornecedor",
  Alocações: "AlocacaoProfissional",
};

export default function RelatoriosPage({ getObras }) {
  const [filtros, setFiltros] = useState({
    dtInicio: "",
    dtFim: "",
    obra: "",
    categoria: "",
  });

  const [relatorios, setRelatorios] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [obras, setObras] = useState([]);
  const [loading, setLoading] = useState(false);

  // Carregar obras ao montar (se você tiver uma função externa getObras, use-a)
  useEffect(() => {
    async function carregar() {
      try {
        if (getObras) {
          const resp = await getObras();
          setObras(resp.data || []);
        }
      } catch (err) {
        console.error("Erro ao carregar obras:", err);
      }
    }
    carregar();
  }, [getObras]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({ ...prev, [name]: value }));
  };

  const formatCell = (val) => {
    if (val == null || val === "") return "";
    // tenta detectar data ISO
    const d = new Date(val);
    if (!Number.isNaN(d.getTime()) && typeof val === "string" && val.includes("T")) {
      return d.toLocaleDateString("pt-BR");
    }
    if (typeof val === "number") return val.toLocaleString("pt-BR");
    return String(val);
  };

  const gerarRelatorio = async () => {
    if (!filtros.categoria) {
      setRelatorios([]);
      setHeaders([]);
      return;
    }

    const entidade = entidadeMap[filtros.categoria];
    if (!entidade) {
      alert("Entidade não mapeada para essa categoria.");
      return;
    }

    setLoading(true);
    try {
      const params = {};
      if (filtros.dtInicio) params.dtInicio = filtros.dtInicio;
      if (filtros.dtFim) params.dtFim = filtros.dtFim;
      if (filtros.obra) params.obra = filtros.obra;

      const resp = await getModel(entidade, params);
      const dados = resp.data || [];

      setRelatorios(dados);

      // cabeçalhos dinâmicos (quando retornar lista de objetos/dicionários)
      if (dados.length > 0 && typeof dados[0] === "object") {
        const keys = Object.keys(dados[0]);
        setHeaders(keys);
      } else {
        setHeaders([]);
      }
    } catch (err) {
      console.error("Erro ao gerar relatório:", err);
      setRelatorios([]);
      setHeaders([]);
    } finally {
      setLoading(false);
    }
  };

  const exportarRelatorio = async (tipo) => {
    if (!filtros.categoria) {
      alert("Selecione a categoria antes de exportar.");
      return;
    }

    const entidade = entidadeMap[filtros.categoria];
    const params = {};
    if (filtros.dtInicio) params.dtInicio = filtros.dtInicio;
    if (filtros.dtFim) params.dtFim = filtros.dtFim;
    if (filtros.obra) params.obra = filtros.obra;

    try {
      let resp;
      if (tipo === "CSV") resp = await exportModelCSV(entidade, params);
      else resp = await exportModelPDF(entidade, params);

      const mime = tipo === "CSV" ? "text/csv" : "application/pdf";
      const ext = tipo.toLowerCase();
      const blob = new Blob([resp.data], { type: mime });
      saveAs(blob, `${entidade}.${ext}`);
    } catch (err) {
      console.error("Erro ao exportar:", err);
      alert("Erro ao exportar relatório");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-construx-darkGray">Relatórios</h1>

      <div className="bg-white p-5 rounded-lg shadow border">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Filtros</h2>

        <div className="flex items-center gap-4">
          <div className="flex-1 flex gap-4 justify-center">
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Dt. Início</label>
              <input type="date" name="dtInicio" value={filtros.dtInicio} onChange={handleChange}
                className="p-2 border rounded mt-1 w-full" />
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Dt. Fim</label>
              <input type="date" name="dtFim" value={filtros.dtFim} onChange={handleChange}
                className="p-2 border rounded mt-1 w-full" />
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Obra</label>
              <select name="obra" value={filtros.obra} onChange={handleChange}
                className="p-2 border rounded mt-1 w-full">
                <option value="">Todas</option>
                {obras.map((o) => (
                  <option key={o.idObra} value={o.nome}>{o.nome}</option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Categoria</label>
              <select name="categoria" value={filtros.categoria} onChange={handleChange}
                className="p-2 border rounded mt-1 w-full">
                <option value="">Selecione...</option>
                {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button onClick={gerarRelatorio} className="px-4 py-2 bg-blue-600 text-white rounded">
              Gerar Relatório
            </button>
            <button onClick={() => exportarRelatorio("CSV")} className="px-4 py-2 bg-green-600 text-white rounded">
              Exportar CSV
            </button>
            <button onClick={() => exportarRelatorio("PDF")} className="px-4 py-2 bg-red-600 text-white rounded">
              Exportar PDF
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-lg shadow border">
        <h3 className="text-lg font-semibold mb-4">Resultados</h3>
        {loading && <p className="text-blue-600">Carregando...</p>}

        <div className="overflow-x-auto">
          {relatorios.length === 0 ? (
            <div className="text-center py-6 text-gray-500">Nenhum relatório gerado.</div>
          ) : (
            <table className="w-full table-auto border-collapse border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  {headers.length > 0 ? (
                    headers.map((h) => <th key={h} className="border px-4 py-2">{h}</th>)
                  ) : (
                    // fallback - se itens forem do formato conhecido
                    <>
                      <th className="border px-4 py-2">Obra</th>
                      <th className="border px-4 py-2">Categoria</th>
                      <th className="border px-4 py-2">Descrição</th>
                      <th className="border px-4 py-2">Quantidade</th>
                      <th className="border px-4 py-2">Data</th>
                    </>
                  )}
                </tr>
              </thead>

              <tbody>
                {relatorios.map((r, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    {headers.length > 0 ? (
                      headers.map((h) => <td key={h} className="border px-4 py-2">{formatCell(r[h])}</td>)
                    ) : (
                      <>
                        <td className="border px-4 py-2">{r.obra}</td>
                        <td className="border px-4 py-2">{r.categoria}</td>
                        <td className="border px-4 py-2">{r.descricao}</td>
                        <td className="border px-4 py-2">{formatCell(r.quantidade)}</td>
                        <td className="border px-4 py-2">{formatCell(r.data)}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
