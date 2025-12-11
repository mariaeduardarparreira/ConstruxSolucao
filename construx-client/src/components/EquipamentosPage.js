// components/Equipamentos/EquipamentosPage.js
import React, { useEffect, useState } from "react";
import { getEquipamentos, deleteEquipamento } from "../services/api";
import EquipamentoForm from "./Equipamentos/EquipamentoForm";

export default function EquipamentosPage() {
  const [equipamentos, setEquipamentos] = useState([]);

  const carregar = async () => {
    const res = await getEquipamentos();
    setEquipamentos(res.data);
  };

  useEffect(() => {
    carregar();
  }, []);

  const excluir = async (id) => {
    if (window.confirm("Deseja excluir este equipamento?")) {
      await deleteEquipamento(id);
      carregar();
    }
  };

  return (
    <div className="space-y-6">
      <EquipamentoForm onCadastrado={carregar} />

      <div className="bg-white p-5 rounded-lg shadow border border-construx-lightGray">
        <h3 className="text-lg font-semibold text-construx-darkGray mb-4">Equipamentos Cadastrados</h3>
        <table className="w-full table-auto border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Nome</th>
              <th className="border px-4 py-2">Quantidade</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Ações</th>
            </tr>
          </thead>
          <tbody>
            {equipamentos.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-3 text-gray-500">
                  Nenhum equipamento cadastrado.
                </td>
              </tr>
            ) : (
              equipamentos.map((eq) => (
                <tr key={eq.idEquipamento}>
                  <td className="border px-4 py-2">{eq.nome}</td>
                  <td className="border px-4 py-2">{eq.quantidade}</td>
                  <td className="border px-4 py-2">{eq.status}</td>
                  <td className="border px-4 py-2 text-center">
                    <button
                      onClick={() => excluir(eq.idEquipamento)}
                      className="px-3 py-1 bg-construx-red text-white rounded"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
