import React from "react";

export default function ObraTable({ obras, onEditar, onExcluir }) {
  if (!obras || obras.length === 0) {
    return (
      <p className="text-gray-600 text-center border border-construx-lightGray rounded-lg p-4">
        Nenhuma obra cadastrada.
      </p>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow border border-construx-lightGray overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-construx-green text-white">
          <tr>
            <th className="p-2 text-left">Nome</th>
            <th className="p-2 text-left">Localização</th>
            <th className="p-2 text-left">Data de Início</th>
            <th className="p-2 text-left">Data de Fim</th>
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Orçamento (R$)</th>
            <th className="p-2 text-left">Ações</th>
          </tr>
        </thead>

        <tbody>
          {obras.map((obra) => (
            <tr
              key={obra.idObra}
              className="border-b hover:bg-construx-lightGray transition-colors"
            >
              <td className="p-2">{obra.nome}</td>
              <td className="p-2">{obra.localizacao}</td>
              <td className="p-2">
                {obra.dataInicio
                  ? new Date(obra.dataInicio).toLocaleDateString()
                  : "-"}
              </td>
              <td className="p-2">
                {obra.dataFim
                  ? new Date(obra.dataFim).toLocaleDateString()
                  : "-"}
              </td>
              <td className="p-2">{obra.status}</td>
              <td className="p-2 text-right">
                {obra.orcamento !== undefined && obra.orcamento !== null
                  ? obra.orcamento.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })
                  : "-"}
              </td>

              <td className="p-2 flex gap-2">
                {/* Botão Editar */}
                <button
                  onClick={() => onEditar(obra)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
                >
                  Editar
                </button>

                {/* Botão Excluir */}
                <button
                  onClick={() => onExcluir(obra.idObra)}
                  className="bg-construx-red text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
