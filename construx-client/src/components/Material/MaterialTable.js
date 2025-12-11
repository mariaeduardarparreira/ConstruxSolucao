import React, { useEffect, useState } from "react";
import { getMateriais, deleteMaterial } from "../../services/api";

export default function MaterialTable({ onEditar, refresh }) {
  const [materiais, setMateriais] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregar = async () => {
    try {
      setLoading(true);
      const resp = await getMateriais();
      setMateriais(resp.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, [refresh]);

  if (loading) {
    return <p className="text-gray-600 mt-6">Carregando materiais...</p>;
  }

  if (!materiais.length) {
    return (
      <p className="text-gray-600 mt-6">
        Nenhum material cadastrado ainda.
      </p>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow border border-construx-lightGray overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-construx-green text-white">
          <tr>
            <th className="border p-2">Nome</th>
            <th className="border p-2">Unidade</th>
            <th className="border p-2">Estoque</th>
            <th className="border p-2">Custo</th>
            <th className="border p-2 text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          {materiais.map((m) => (
            <tr key={m.idMaterial} className="hover:bg-gray-50 transition">
              <td className="border p-2">{m.nome}</td>
              <td className="border p-2">{m.unidadeMedida}</td>
              <td className="border p-2">{m.qtdEstoque}</td>

              <td className="border p-2 text-right">
                {m.custo !== undefined && m.custo !== null
                  ? m.custo.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })
                  : "-"}
              </td>

              <td className="border p-2">
                <div className="flex gap-2 justify-center">
                  <button
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
                    onClick={() => onEditar(m)}
                  >
                    Editar
                  </button>

                  <button
                    className="bg-construx-red text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                    onClick={async () => {
                      if (window.confirm("Excluir este material?")) {
                        await deleteMaterial(m.idMaterial);
                        carregar();
                      }
                    }}
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
