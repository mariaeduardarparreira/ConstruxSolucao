import React, { useState, useEffect } from "react";
import { getEquipamentos } from "../../../services/api";

export default function ManutencaoForm({ manutencaoEditando, onSalvar, setMensagem }) {
  const [equipamentos, setEquipamentos] = useState([]);

  const tiposManutencao = [
    "Preventiva",
    "Corretiva",
    "Inspeção",
    "Lubrificação",
    "Troca de Peças",
    "Revisão Geral",
    "Calibração",
    "Outro",
  ];

  const [formData, setFormData] = useState({
    tipo: "",
    dataAgendada: "",
    dataExecucao: new Date().toISOString().split("T")[0],
    custo: "",
    observacao: "",
    idEquipamento: "",
  });

  useEffect(() => {
    async function carregarEquipamentos() {
      try {
        const res = await getEquipamentos();
        setEquipamentos(res.data);
      } catch (err) {
        console.error("Erro ao carregar equipamentos:", err);
      }
    }
    carregarEquipamentos();
  }, []);

  useEffect(() => {
    if (manutencaoEditando) {
      const valor = manutencaoEditando.custo ?? 0;

      const custoFormatado = Number(valor)
        .toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

      setFormData({
        tipo: manutencaoEditando.tipo ?? "",
        dataAgendada: manutencaoEditando.dataAgendada
          ? manutencaoEditando.dataAgendada.split("T")[0]
          : "",
        custo: custoFormatado,
        observacao: manutencaoEditando.observacao ?? "",
        idEquipamento: manutencaoEditando.idEquipamento ?? "",
        dataExecucao: manutencaoEditando.dataExecucao
          ? manutencaoEditando.dataExecucao.split("T")[0]
          : new Date().toISOString().split("T")[0],
      });
    }
  }, [manutencaoEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "observacao") {
      newValue = newValue.replace(/\s+/g, " ").trimStart();
      if (newValue.length > 200) {
        newValue = newValue.slice(0, 200);
      }
    }

    if (name === "custo") {
      let valor = value.replace(/\D/g, "");
      if (!valor) {
        setFormData((prev) => ({ ...prev, custo: "" }));
        return;
      }
      const numero = (parseInt(valor, 10) / 100).toFixed(2);
      const formatado = numero
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      setFormData((prev) => ({ ...prev, custo: formatado }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // =======================
    // VALIDAÇÕES
    // =======================
    if (!formData.tipo) {
      setMensagem({ tipo: "erro", texto: "Selecione o tipo de manutenção." });
      return;
    }

    if (!formData.idEquipamento) {
      setMensagem({ tipo: "erro", texto: "Selecione um equipamento." });
      return;
    }

    if (!formData.dataAgendada) {
      setMensagem({ tipo: "erro", texto: "Informe a data agendada." });
      return;
    }

    const hoje = new Date().toISOString().split("T")[0];
    if (formData.dataAgendada < hoje) {
      setMensagem({ tipo: "erro", texto: "Data agendada não pode ser anterior à data atual." });
      return;
    }

    if (!formData.custo) {
      setMensagem({ tipo: "erro", texto: "Informe o custo da manutenção." });
      return;
    }

    const custoNumerico = Number(formData.custo.replace(/\./g, "").replace(",", "."));
    if (isNaN(custoNumerico) || custoNumerico < 0) {
      setMensagem({ tipo: "erro", texto: "Custo inválido. Informe um valor numérico positivo." });
      return;
    }

    const payload = {
      tipo: formData.tipo,
      idEquipamento: Number(formData.idEquipamento),
      observacao: formData.observacao,
      custo: Number(custoNumerico.toFixed(2)),
      dataAgendada: formData.dataAgendada
        ? new Date(formData.dataAgendada).toISOString().split("Z")[0]
        : null,
      dataExecucao: formData.dataExecucao
        ? new Date(formData.dataExecucao).toISOString().split("Z")[0]
        : new Date().toISOString().split("Z")[0],
    };

    console.log("ENVIANDO PARA API:", payload);
    onSalvar(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 border rounded shadow space-y-4"
    >
      <h2 className="text-xl font-semibold">
        {manutencaoEditando ? "Editar Manutenção" : "Agendar Manutenção"}
      </h2>

      {/* Tipo */}
      <div>
        <label className="font-medium text-sm">Tipo</label>
        <select
          className="w-full p-2 border rounded mt-1"
          name="tipo"
          value={formData.tipo}
          onChange={handleChange}
          required
        >
          <option value="">Selecione...</option>
          {tiposManutencao.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Equipamento */}
      <div>
        <label className="font-medium text-sm">Equipamento</label>
        <select
          name="idEquipamento"
          value={formData.idEquipamento}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded mt-1"
        >
          <option value="">Selecione...</option>
          {equipamentos.map((e) => (
            <option key={e.idEquipamento} value={e.idEquipamento}>
              {e.nome}
            </option>
          ))}
        </select>
      </div>

      {/* Data */}
      <div>
        <label className="font-medium text-sm">Data Agendada</label>
        <input
          type="date"
          className="w-full p-2 border rounded"
          name="dataAgendada"
          value={formData.dataAgendada}
          onChange={handleChange}
          required
        />
      </div>

      {/* Custo */}
      <div>
        <label className="font-medium text-sm">Custo</label>
        <input
          type="text"
          name="custo"
          value={formData.custo}
          onChange={handleChange}
          className="w-full p-2 border rounded mt-1 text-right"
          placeholder="0,00"
        />
      </div>

      {/* Observação */}
      <div>
        <label className="font-medium text-sm">Observação</label>
        <textarea
          className="w-full p-2 border rounded"
          name="observacao"
          value={formData.observacao}
          onChange={handleChange}
          maxLength={200}
          placeholder="Máximo 200 caracteres"
        ></textarea>
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-construx-green text-white rounded"
      >
        Salvar
      </button>
    </form>
  );
}