import React, { useState, useEffect } from "react";
import EquipamentoTable from "../components/Equipamentos/EquipamentoTable";
import EquipamentoForm from "../components/Equipamentos/EquipamentoForm";
import ManutencaoTable from "../components/Equipamentos/Manutencao/ManutencaoTable";
import ManutencaoForm from "../components/Equipamentos/Manutencao/ManutencaoForm";
import { getEquipamentos, agendarManutencao, atualizarManutencao } from "../services/api";

export default function EquipamentosPage() {
  const [abaAtiva, setAbaAtiva] = useState("equipamentos");

  const [equipamentoEditando, setEquipamentoEditando] = useState(null);
  const [manutencaoEditando, setManutencaoEditando] = useState(null);

  const [equipamentoSelecionado, setEquipamentoSelecionado] = useState(null);

  const [equipamentos, setEquipamentos] = useState([]);

  const [refresh, setRefresh] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const recarregar = () => setRefresh(!refresh);

  // Carrega equipamentos para dropdown da manutenção
  useEffect(() => {
    const carregar = async () => {
      const resp = await getEquipamentos();
      setEquipamentos(resp.data);
    };
    carregar();
  }, [refresh]);

  // Salvar manutenção (CREATE ou UPDATE)
  const salvarManutencao = async (dados) => {
    try {
      if (manutencaoEditando) {
        await atualizarManutencao(dados);
      } else {
        await agendarManutencao(dados);
      }

      setMensagem({ tipo: "sucesso", texto: "Manutenção salva com sucesso!" });
      setManutencaoEditando(null);
      recarregar();

    } catch (error) {
      setMensagem({ tipo: "erro", texto: "Erro ao salvar manutenção." });
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* ABAS */}
      <div className="flex border-b border-gray-300">
        <button
          onClick={() => setAbaAtiva("equipamentos")}
          className={`px-6 py-2 font-medium border-b-2 ${abaAtiva === "equipamentos"
              ? "border-construx-green text-construx-green"
              : "border-transparent text-gray-600 hover:text-construx-green"
            }`}
        >
          Equipamentos
        </button>

        <button
          onClick={() => setAbaAtiva("manutencoes")}
          className={`px-6 py-2 font-medium border-b-2 ${abaAtiva === "manutencoes"
              ? "border-construx-green text-construx-green"
              : "border-transparent text-gray-600 hover:text-construx-green"
            }`}
        >
          Manutenções
        </button>
      </div>

      {/* MENSAGEM */}
      {mensagem && (
        <div
          className={`p-3 rounded text-sm font-medium ${mensagem.tipo === "sucesso"
              ? "bg-green-100 text-green-700 border border-green-400"
              : "bg-red-100 text-red-700 border border-red-400"
            }`}
        >
          {mensagem.texto}
        </div>
      )}

      {/* ABA EQUIPAMENTOS */}
      {abaAtiva === "equipamentos" && (
        <>
          <EquipamentoTable
            refresh={refresh}
            onEditar={setEquipamentoEditando}
            onSelecionar={setEquipamentoSelecionado}
          />

          <EquipamentoForm
            equipamentoEditando={equipamentoEditando}
            setEquipamentoEditando={setEquipamentoEditando}
            onSalvar={recarregar}
            setMensagem={setMensagem}
          />
        </>
      )}

      {/* ABA MANUTENÇÕES */}
      {abaAtiva === "manutencoes" && (
        <>
          <ManutencaoTable
            refresh={refresh}
            idEquipamento={equipamentoSelecionado?.idEquipamento || 0}
            onEditar={setManutencaoEditando}
          />

          <ManutencaoForm
            manutencaoEditando={manutencaoEditando}
            equipamentos={equipamentos}
            onSalvar={salvarManutencao}
            setMensagem={setMensagem}
          />
        </>
      )}
    </div>
  );
}
