import React, { useState, useEffect } from "react";
import { createObra, updateObra } from "../services/api";

export default function ObraForm({ onSalvar, obraEditando, setObraEditando, setMensagem }) {
  const [formData, setFormData] = useState({
    idObra: "",
    nome: "",
    endereco: "",
    dataInicio: "",
    dataFim: "",
    status: "",
    orcamento: "",
  });

  useEffect(() => {
    if (obraEditando) {
      const valorOrcamento = obraEditando.orcamento ?? obraEditando.Orcamento ?? 0;

      // Formatar para BRL
      const formatado = Number(valorOrcamento)
        .toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

      setFormData({
        idObra: obraEditando.idObra ?? obraEditando.idObra ?? 0,
        nome: obraEditando.nome ?? obraEditando.Nome ?? "",
        endereco: obraEditando.localizacao ?? obraEditando.endereco ?? obraEditando.Localizacao ?? "",
        dataInicio: obraEditando.dataInicio
          ? obraEditando.dataInicio.split("T")[0]
          : obraEditando.DataInicio?.split("T")[0] ?? "",
        dataFim: obraEditando.dataFim
          ? obraEditando.dataFim.split("T")[0]
          : obraEditando.DataFim?.split("T")[0] ?? "",
        status: obraEditando.status ?? obraEditando.Status ?? "",
        orcamento: formatado,
      });
    }
  }, [obraEditando]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Cria o objeto com os dados corretos para enviar à API
    const obraPayload = {
      idObra: formData.idObra || 0, // só envia se estiver editando
      nome: formData.nome,
      localizacao: formData.endereco,
      dataInicio: formData.dataInicio || null,
      dataFim: formData.dataFim || null,
      status: formData.status,
      orcamento: parseFloat(
        (formData.orcamento || "0").replace(/\./g, "").replace(",", ".")
      ),
    };

    try {
      if (obraEditando) {
        await updateObra(obraEditando.idObra, obraPayload);
        setMensagem({ tipo: "sucesso", texto: "Obra atualizada com sucesso!" });
      } else {
        await createObra(obraPayload);
        setMensagem({ tipo: "sucesso", texto: "Obra cadastrada com sucesso!" });
      }

      // Reseta o formulário
      setFormData({
        nome: "",
        endereco: "",
        dataInicio: "",
        dataFim: "",
        status: "",
        orcamento: "",
      });

      setObraEditando(null);
      onSalvar();
    } catch (error) {
      console.error("Erro ao salvar obra:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao salvar obra." });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-lg shadow space-y-4 border border-construx-lightGray">
      <h2 className="text-xl font-semibold text-construx-darkGray">{obraEditando ? "Editar Obra" : "Cadastrar Nova Obra"}</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">Nome</label>
          <input name="nome" value={formData.nome} onChange={handleChange} required className="w-full p-2 border rounded mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Endereço</label>
          <input name="endereco" value={formData.endereco} onChange={handleChange} required className="w-full p-2 border rounded mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Data Início</label>
          <input type="date" name="dataInicio" value={formData.dataInicio} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Data Fim</label>
          <input type="date" name="dataFim" value={formData.dataFim} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Status</label>
          <input name="status" value={formData.status} onChange={handleChange} className="w-full p-2 border rounded mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700">Orçamento</label>
          <input
            type="text"
            name="orcamento"
            value={formData.orcamento}
            onChange={(e) => {
              let valor = e.target.value;

              // Remove tudo que não é número
              valor = valor.replace(/\D/g, "");

              // Converte para número e divide por 100 para ter 2 casas decimais
              const numero = (parseInt(valor, 10) / 100).toFixed(2);

              // Formata em padrão BRL
              const formatado = numero
                .toString()
                .replace(".", ",")
                .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

              setFormData((prev) => ({ ...prev, orcamento: formatado }));
            }}
            className="w-full p-2 border rounded mt-1 text-right"
          />
        </div>
      </div>
      <div className="flex gap-3 justify-end">
        {obraEditando && <button type="button" onClick={() => { setObraEditando(null); setFormData({ nome: "", endereco: "", dataInicio: "", dataFim: "", status: "", orcamento: "" }); }} className="px-4 py-2 rounded bg-construx-red text-white">Cancelar</button>}
        <button type="submit" className="px-4 py-2 rounded bg-construx-green text-white">{obraEditando ? "Atualizar" : "Cadastrar"}</button>
      </div>
    </form>
  );
}
