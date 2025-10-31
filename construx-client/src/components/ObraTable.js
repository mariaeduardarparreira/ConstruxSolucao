import React from "react";

const ObraTable = ({ obras, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Obras Cadastradas</h2>
      <table className="w-full text-sm text-left text-gray-700">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="py-3 px-4 rounded-tl-lg">Nome</th>
            <th className="py-3 px-4">Endereço</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4">Orçamento</th>
            <th className="py-3 px-4 rounded-tr-lg text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {obras && obras.length > 0 ? (
            obras.map((obra) => (
              <tr
                key={obra.idObra}
                className="border-b hover:bg-gray-50 transition-all"
              >
                <td className="py-2 px-4">{obra.nome}</td>
                <td className="py-2 px-4">
                  {/* Verifica ambos os nomes possíveis */}
                  {obra.endereco || obra.localizacao || "—"}
                </td>
                <td className="py-2 px-4">{obra.status}</td>
                <td className="py-2 px-4">
                  R$ {obra.orcamento?.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </td>
                <td className="py-2 px-4 text-center flex justify-center gap-2">
                  <button
                    onClick={() => onEdit(obra)}
                    className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(obra.idObra)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="py-3 text-center text-gray-500">
                Nenhuma obra cadastrada.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ObraTable;
