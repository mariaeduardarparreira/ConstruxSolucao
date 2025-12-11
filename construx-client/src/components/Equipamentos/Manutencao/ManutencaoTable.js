import React from "react";

export default function ManutencaoTable({ manutencoes, onEditar }) {
  if (!manutencoes?.length) {
    return <p className="text-gray-600 mt-6"></p>;
  }

  return (
    <div className="bg-white shadow rounded border overflow-hidden">
      <table className="w-full border-collapse">
        <thead className="bg-construx-green text-white">
          <tr>
            <th className="p-2 border">Tipo</th>
            <th className="p-2 border">Agendada</th>
            <th className="p-2 border">Execução</th>
            <th className="p-2 border">Custo</th>
            <th className="p-2 border text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          {manutencoes.map((m) => (
            <tr key={m.idManut} className="hover:bg-gray-50">
              <td className="border p-2">{m.tipo}</td>
              <td className="border p-2">{m.dataAgendada}</td>
              <td className="border p-2">{m.dataExecucao || "-"}</td>
              <td className="border p-2">{m.custo?.toFixed(2)}</td>
              <td className="border p-2 text-center">
                <button
                  onClick={() => onEditar(m)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
