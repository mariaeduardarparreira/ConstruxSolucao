import React, { useState } from "react";

const obrasMock = [
  { id: 1, nome: "Obra A" },
  { id: 2, nome: "Obra B" },
];

const categoriasMock = [
  "Materiais",
  "Equipamentos",
  "Profissionais",
];

export default function RelatoriosPage() {
  const [filtros, setFiltros] = useState({
    dtInicio: "",
    dtFim: "",
    obra: "",
    categoria: "",
  });

  const [relatorios, setRelatorios] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({ ...prev, [name]: value }));
  };

  const gerarRelatorio = () => {
    const mock = [
      { id: 1, obra: filtros.obra || "Obra A", categoria: filtros.categoria || "Materiais", descricao: "Cimento", quantidade: 100, data: "2025-11-01" },
      { id: 2, obra: filtros.obra || "Obra B", categoria: filtros.categoria || "Equipamentos", descricao: "Betoneira", quantidade: 2, data: "2025-11-03" },
    ];
    setRelatorios(mock);
  };

  const exportarRelatorio = (tipo) => {
    alert(`Exportando relatório em ${tipo}...`);
  };

  return (
    <div className="space-y-6">
      {/* Filtros + botões */}
      <div className="bg-white p-5 rounded-lg shadow border">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Filtros</h2>

        <div className="flex items-center gap-4">
          {/* Coluna de parâmetros */}
          <div className="flex-1 flex gap-4 justify-center">
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Dt. Início</label>
              <input
                type="date"
                name="dtInicio"
                value={filtros.dtInicio}
                onChange={handleChange}
                className="p-2 border rounded mt-1 w-full"
              />
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Dt. Fim</label>
              <input
                type="date"
                name="dtFim"
                value={filtros.dtFim}
                onChange={handleChange}
                className="p-2 border rounded mt-1 w-full"
              />
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Obra</label>
              <select
                name="obra"
                value={filtros.obra}
                onChange={handleChange}
                className="p-2 border rounded mt-1 w-full"
              >
                <option value="">Todas</option>
                {obrasMock.map((o) => (
                  <option key={o.id} value={o.nome}>
                    {o.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700">Categoria</label>
              <select
                name="categoria"
                value={filtros.categoria}
                onChange={handleChange}
                className="p-2 border rounded mt-1 w-full"
              >
                <option value="">Todas</option>
                {categoriasMock.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Botões empilhados à direita */}
          <div className="flex flex-col gap-2">
            <button
              onClick={gerarRelatorio}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Gerar Relatório
            </button>
            <button
              onClick={() => exportarRelatorio("CSV")}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Exportar CSV
            </button>
            <button
              onClick={() => exportarRelatorio("PDF")}
              className="px-4 py-2 bg-red-600 text-white rounded"
            >
              Exportar PDF
            </button>
          </div>
        </div>
      </div>

      {/* Tabela de Resultados */}
      <div className="bg-white p-5 rounded-lg shadow border">
        <h3 className="text-lg font-semibold mb-4">Resultados</h3>
        <table className="w-full table-auto border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Obra</th>
              <th className="border px-4 py-2">Categoria</th>
              <th className="border px-4 py-2">Descrição</th>
              <th className="border px-4 py-2">Quantidade</th>
              <th className="border px-4 py-2">Data</th>
            </tr>
          </thead>
          <tbody>
            {relatorios.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-3 text-gray-500">
                  Nenhum relatório gerado.
                </td>
              </tr>
            ) : (
              relatorios.map((r) => (
                <tr key={r.id}>
                  <td className="border px-4 py-2">{r.obra}</td>
                  <td className="border px-4 py-2">{r.categoria}</td>
                  <td className="border px-4 py-2">{r.descricao}</td>
                  <td className="border px-4 py-2">{r.quantidade}</td>
                  <td className="border px-4 py-2">{r.data}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
