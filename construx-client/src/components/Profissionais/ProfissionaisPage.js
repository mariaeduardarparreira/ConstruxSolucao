import React, { useState, useEffect } from "react";
import { getProfissionais, deleteProfissional } from "../../services/api";
import ProfissionalForm from "./ProfissionalForm";

export default function ProfissionaisPage() {
  const [profissionais, setProfissionais] = useState([]);

  const carregar = async () => {
    const res = await getProfissionais();
    setProfissionais(res.data);
  };

  useEffect(() => { carregar(); }, []);

  const excluir = async (id) => {
    if (window.confirm("Deseja excluir este profissional?")) {
      await deleteProfissional(id);
      carregar();
    }
  };

  return (
    <div className="space-y-6">
      <ProfissionalForm onCadastrado={carregar} />

      <div className="bg-white p-5 rounded-lg shadow border">
        <h3 className="text-lg font-semibold mb-4">Profissionais Cadastrados</h3>
        <table className="w-full table-auto border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Nome</th>
              <th className="border px-4 py-2">Função</th>
              <th className="border px-4 py-2">Telefone</th>
              <th className="border px-4 py-2">Ações</th>
            </tr>
          </thead>
          <tbody>
            {profissionais.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-3 text-gray-500">Nenhum profissional cadastrado.</td>
              </tr>
            ) : (
              profissionais.map((p) => (
                <tr key={p.idProfissional}>
                  <td className="border px-4 py-2">{p.nome}</td>
                  <td className="border px-4 py-2">{p.funcao}</td>
                  <td className="border px-4 py-2">{p.telefone}</td>
                  <td className="border px-4 py-2 text-center">
                    <button onClick={() => excluir(p.idProfissional)} className="px-3 py-1 bg-red-600 text-white rounded">Excluir</button>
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
