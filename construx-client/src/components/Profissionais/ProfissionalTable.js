import React, { useState, useEffect } from "react";
import { getProfissionais, deleteProfissional } from "../../services/api";

export default function ProfissionalTable({ onEditar, refresh }) {
  const [profissionais, setProfissionais] = useState([]);
  const [loading, setLoading] = useState(true);

  function formatarCPF(cpf) {
  if (!cpf) return "";
  return cpf
    .toString()
    .padStart(11, "0")
    .replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}

function formatarTelefone(tel) {
  if (!tel) return "";
  const t = tel.toString();
  return t.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
}

  const carregar = async () => {
    try {
      setLoading(true);
      const resp = await getProfissionais();
      setProfissionais(resp.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, [refresh]);

  if (loading) return <p>Carregando...</p>;
  if (!profissionais.length) {
    return <p className="mt-6 text-gray-600">Nenhum profissional cadastrado.</p>;
  }

  return (
    <div className="bg-white rounded-lg shadow border overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-construx-green text-white">
          <tr>
            <th className="border p-2">Nome</th>
            <th className="border p-2">Cargo</th>
            <th className="border p-2">CPF</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Telefone</th>
            <th className="border p-2 text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          {profissionais.map((p) => (
            <tr key={p.idProfissional} className="hover:bg-gray-50">
              <td className="border p-2">{p.nome}</td>
              <td className="border p-2">{p.cargo}</td>
              <td className="border p-2">{formatarCPF(p.cpf)}</td>
              <td className="border p-2">{p.email}</td>
              <td className="border p-2">{formatarTelefone(p.telefone)}</td>
              <td className="border p-2">
                <div className="flex gap-2 justify-center">
                  <button
                    className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
                    onClick={() => onEditar(p)}
                  >
                    Editar
                  </button>

                  <button
                    className="bg-construx-red text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                    onClick={async () => {
                      if (window.confirm("Excluir este profissional?")) {
                        await deleteProfissional(p.idProfissional);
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
