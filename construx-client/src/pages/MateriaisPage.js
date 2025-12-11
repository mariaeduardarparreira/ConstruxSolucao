import React, { useState } from "react";
import MaterialForm from "../components/Material/MaterialForm";
import MaterialTable from "../components/Material/MaterialTable";
import MovimentacaoMaterialForm from "../components/Material/MovimentacaoMaterialForm";

export default function MateriaisPage() {
  const [abaAtiva, setAbaAtiva] = useState("materiais");
  const [materialEditando, setMaterialEditando] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const recarregar = () => setRefresh(!refresh);

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Abas */}
      <div className="flex border-b border-gray-300">
        <button
          onClick={() => setAbaAtiva("materiais")}
          className={`px-6 py-2 font-medium border-b-2 ${
            abaAtiva === "materiais"
              ? "border-construx-green text-construx-green"
              : "border-transparent text-gray-600 hover:text-construx-green"
          }`}
        >
          Materiais
        </button>

        <button
          onClick={() => setAbaAtiva("movimentacoes")}
          className={`px-6 py-2 font-medium border-b-2 ${
            abaAtiva === "movimentacoes"
              ? "border-construx-green text-construx-green"
              : "border-transparent text-gray-600 hover:text-construx-green"
          }`}
        >
          Movimentação de Materiais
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

      {/* Conteúdo das abas */}
      {abaAtiva === "materiais" && (
        <>
          <MaterialTable
            refresh={refresh}
            onEditar={setMaterialEditando}
          />

          <MaterialForm
            materialEditando={materialEditando}
            setMaterialEditando={setMaterialEditando}
            onSalvar={recarregar}
            setMensagem={setMensagem}
          />
        </>
      )}

      {abaAtiva === "movimentacoes" && (
        <MovimentacaoMaterialForm />
      )}
    </div>
  );
}
