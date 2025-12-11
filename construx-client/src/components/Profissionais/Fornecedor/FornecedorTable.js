import React, { useEffect, useState } from "react";
import { getFornecedores, deleteFornecedor } from "../../../services/api";

const formatarCpfCnpj = (valor) => {
  if (!valor) return "";
  valor = valor.toString().replace(/\D/g, "");
  
  if (valor.length <= 11) {
    return valor
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  return valor
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
};

const formatarTelefone = (valor) => {
  if (!valor) return "";
  valor = valor.toString().replace(/\D/g, "");
  return valor
    .replace(/^(\d{2})(\d)/g, "($1) $2")
    .replace(/(\d{5})(\d{4})$/, "$1-$2");
};

export default function FornecedorTable({ onEditar, refresh }) {
  const [lista, setLista] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregar = async () => {
    try {
      setLoading(true);
      const r = await getFornecedores();
      setLista(r.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, [refresh]);

  if (loading) return <p>Carregando...</p>;
  if (!lista.length)
    return <p className="mt-4 text-gray-600">Nenhum fornecedor cadastrado.</p>;

  return (
    <div className="bg-white rounded-lg shadow border overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-construx-green text-white">
          <tr>
            <th className="p-2 border">Nome</th>
            <th className="p-2 border">CNPJ</th>
            <th className="p-2 border">Contato</th>
            <th className="p-2 border text-center">Ações</th>
          </tr>
        </thead>

        <tbody>
          {lista.map((f) => (
            <tr key={f.idFornecedor} className="hover:bg-gray-50">
              <td className="p-2 border">{f.nome}</td>

              <td className="p-2 border">
                {formatarCpfCnpj(f.cnpj)}
              </td>

              <td className="p-2 border">
                {formatarTelefone(f.telefone || f.contato)}
              </td>

              <td className="p-2 border">
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => onEditar(f)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                  >
                    Editar
                  </button>

                  <button
                    onClick={async () => {
                      if (window.confirm("Excluir este fornecedor?")) {
                        await deleteFornecedor(f.idFornecedor);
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
