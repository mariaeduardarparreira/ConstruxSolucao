import React, { useState, useEffect } from "react";
import { getObras, deleteObra } from "../services/api";
import ObraForm from "../components/Obra/ObraForm";
import ObraTable from "../components/Obra/ObraTable";

export default function ObrasPage() {
  const [obras, setObras] = useState([]);
  const [obraEditando, setObraEditando] = useState(null);
  const [mensagem, setMensagem] = useState(null);

  const carregarObras = async () => {
    try {
      const response = await getObras();
      // normalize: map backend field names to predictable keys (idObra, nome, localizacao,...)
      const data = response.data.map((o) => ({
        // preserve backend fields, but ensure id is present as idObra
        ...o,
        id: o.id ?? o.idObra ?? o.IdObra ?? o.ID, // fallback
      }));
      setObras(data);
    } catch (error) {
      console.error("Erro ao buscar obras:", error);
      setMensagem({ tipo: "erro", texto: "Falha ao carregar obras." });
    }
  };

  const excluirObra = async (id) => {
    if (!window.confirm("Deseja realmente excluir esta obra?")) return;
    try {
      await deleteObra(id);
      setMensagem({ tipo: "sucesso", texto: "Obra excluída com sucesso!" });
      carregarObras();
    } catch (error) {
      console.error("Erro ao excluir obra:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao excluir obra." });
    }
  };

  useEffect(() => {
    carregarObras();
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-construx-darkGray">Obras</h1>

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

      <ObraForm
        onSalvar={carregarObras}
        obraEditando={obraEditando}
        setObraEditando={setObraEditando}
        setMensagem={setMensagem}
      />

      <ObraTable
        obras={obras}
        onEditar={(obra) => setObraEditando({
          idObra: obra.idObra,
          nome: obra.nome,
          endereco: obra.localizacao,
          dataInicio: obra.dataInicio,
          dataFim: obra.dataFim,
          status: obra.status,
          orcamento: obra.orcamento
        })}
        onExcluir={excluirObra}
      />
    </div>
  );
}
