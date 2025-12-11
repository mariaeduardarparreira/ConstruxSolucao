import React, { useEffect, useState } from "react";
import { getAlocacoes, deleteAlocacao } from "../../../services/api";

const formatarData = (data) => {
  if (!data) return "";
  try {
    return new Date(data).toLocaleDateString("pt-BR");
  } catch {
    return data?.split?.("T")?.[0] || "";
  }
};

export default function AlocacaoTable({ onEditar, refresh }) {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregar = async () => {
    try {
      setLoading(true);
      const resp = await getAlocacoes();
      setLista(resp.data || []);
    } catch {
      setLista([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, [refresh]);

  if (loading) return <p>Carregando...</p>;
  if (!lista.length)
    return <p className="mt-4 text-gray-600">Nenhuma alocação cadastrada.</p>;

  return (
    <div className="bg-white rounded-lg shadow border overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-construx-green text-white">
          <tr>
            <th className="p-2 border">Profissional</th>
            <th className="p-2 border">Obra</th>
            <th className="p-2 border">Departamento</th>
            <th className="p-2 border">Data Início</th>
            <th className="p-2 border">Data Fim</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          {lista.map((a) => (
            <tr key={a.idAloc} className="hover:bg-gray-50">
              <td className="p-2 border">{a.profissional?.nome ?? "-"}</td>
              <td className="p-2 border">{a.obra?.nome ?? "-"}</td>
              <td className="p-2 border">{a.funcao ?? "-"}</td>
              <td className="p-2 border">{formatarData(a.dataInicio)}</td>
              <td className="p-2 border">{formatarData(a.dataFim)}</td>
              <td className="p-2 border">{a.status ?? "-"}</td>

              <td className="p-2 border">
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => onEditar(a)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    Editar
                  </button>

                  <button
                    onClick={async () => {
                      if (window.confirm("Excluir esta alocação?")) {
                        await deleteAlocacao(a.idAloc);
                        carregar();
                      }
                    }}
                    className="bg-construx-red text-white px-3 py-1 rounded hover:bg-red-600 transition"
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