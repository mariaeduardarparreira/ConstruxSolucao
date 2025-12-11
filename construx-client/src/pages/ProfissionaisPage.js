import React, { useState, useEffect } from "react";
import ProfissionalTable from "../components/Profissionais/ProfissionalTable";
import ProfissionalForm from "../components/Profissionais/ProfissionalForm";
import FornecedorTable from "../components/Profissionais/Fornecedor/FornecedorTable";
import FornecedorForm from "../components/Profissionais/Fornecedor/FornecedorForm";
import AlocacaoTable from "../components/Profissionais/AlocacaoProfissionais/AlocacaoTable";
import AlocacaoForm from "../components/Profissionais/AlocacaoProfissionais/AlocacaoForm";
import { getProfissionais } from "../services/api";

export default function ProfissionaisPage() {
  const [abaAtiva, setAbaAtiva] = useState("profissionais");
  const [profissionalEditando, setProfissionalEditando] = useState(null);
  const [fornecedorEditando, setFornecedorEditando] = useState(null);
  const [alocacaoEditando, setAlocacaoEditando] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const recarregar = () => setRefresh(!refresh);

  useEffect(() => {
    const carregar = async () => {
      const resp = await getProfissionais();
      console.log("API profissionais:", resp.data);
    };
    carregar();
  }, [refresh]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Abas */}
      <div className="flex border-b border-gray-300">
        <button
          onClick={() => setAbaAtiva("profissionais")}
          className={`px-6 py-2 font-medium border-b-2 ${
            abaAtiva === "profissionais"
              ? "border-construx-green text-construx-green"
              : "border-transparent text-gray-600 hover:text-construx-green"
          }`}
        >
          Profissionais
        </button>

        <button
          onClick={() => setAbaAtiva("fornecedores")}
          className={`px-6 py-2 font-medium border-b-2 ${
            abaAtiva === "fornecedores"
              ? "border-construx-green text-construx-green"
              : "border-transparent text-gray-600 hover:text-construx-green"
          }`}
        >
          Fornecedores
        </button>

        <button
          onClick={() => setAbaAtiva("alocacoes")}
          className={`px-6 py-2 font-medium border-b-2 ${
            abaAtiva === "alocacoes"
              ? "border-construx-green text-construx-green"
              : "border-transparent text-gray-600 hover:text-construx-green"
          }`}
        >
          Alocações
        </button>
      </div>

      {/* Mensagem */}
      {mensagem && (
        <div
          className={`p-3 rounded text-sm font-medium ${
            mensagem.tipo === "sucesso"
              ? "bg-green-100 text-green-700 border border-green-400"
              : "bg-red-100 text-red-700 border border-red-400"
          }`}
        >
          {mensagem.texto}
        </div>
      )}

      {/* Aba Profissionais */}
      {abaAtiva === "profissionais" && (
        <>
          <ProfissionalTable refresh={refresh} onEditar={setProfissionalEditando} />
          <ProfissionalForm
            profissionalEditando={profissionalEditando}
            setProfissionalEditando={setProfissionalEditando}
            onSalvar={recarregar}
            setMensagem={setMensagem}
          />
        </>
      )}

      {/* Aba Fornecedores */}
      {abaAtiva === "fornecedores" && (
        <>
          <FornecedorTable refresh={refresh} onEditar={setFornecedorEditando} />
          <FornecedorForm
            fornecedorEditando={fornecedorEditando}
            setFornecedorEditando={setFornecedorEditando}
            onSalvar={recarregar}
            setMensagem={setMensagem}
          />
        </>
      )}

      {/* Aba Alocações */}
      {abaAtiva === "alocacoes" && (
        <>
          <AlocacaoTable refresh={refresh} onEditar={setAlocacaoEditando} />
          <AlocacaoForm
            alocacaoEditando={alocacaoEditando}
            setAlocacaoEditando={setAlocacaoEditando}
            onSalvar={recarregar}
            setMensagem={setMensagem}
          />
        </>
      )}
    </div>
  );
}