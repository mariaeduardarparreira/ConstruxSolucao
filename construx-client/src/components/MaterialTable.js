import React from "react";

export default function MaterialTable({ materiais, onEditar, onExcluir }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
      <table className="min-w-full text-sm text-left text-gray-700">
        <thead className="bg-gray-100 font-semibold">
          <tr>
            <th className="py-3 px-4">Nome</th>
            <th className="py-3 px-4">Unidade</th>
            <th className="py-3 px-4">Estoque mínimo</th>
            <th className="py-3 px-4">Saldo</th>
            <th className="py-3 px-4 text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {materiais.length > 0 ? (
            materiais.map((m) => (
              <tr key={m.idMaterial} className="border-t hover:bg-gray-50">
                <td className="py-2 px-4">{m.nome}</td>
                <td className="py-2 px-4">{m.unidade}</td>
                <td className="py-2 px-4">{m.estoqueMinimo}</td>
                <td className="py-2 px-4">{m.saldo}</td>
                <td className="py-2 px-4 text-center space-x-2">
                  <button
                    onClick={() => onEditar(m)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onExcluir(m.idMaterial)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-400">
                Nenhum material cadastrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
