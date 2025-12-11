import React, { useState, useEffect } from "react";
import { createEquipamento, updateEquipamento, getObras } from "../../services/api";

export default function EquipamentoForm({
  equipamentoEditando,
  setEquipamentoEditando,
  onSalvar,
  setMensagem,
}) {
  const categorias = [
    "Elétrico",
    "Hidráulico",
    "Estrutural",
    "Veículo/Máquina",
    "Ferramentas",
    "Segurança",
    "Outro",
  ];

  const statusList = [
    "Disponível",
    "Em uso",
    "Em manutenção",
    "Danificado",
    "Indisponível",
  ];

  const [obras, setObras] = useState([]);

  const [formData, setFormData] = useState({
    idEquipamento: "",
    nome: "",
    tipo: "",
    status: "",
    localizacaoAtual: "",
  });

  useEffect(() => {
    async function carregarObras() {
      try {
        const res = await getObras();
        setObras(res.data);
      } catch (err) {
        console.error("Erro ao carregar obras:", err);
      }
    }
    carregarObras();
  }, []);

  useEffect(() => {
    if (equipamentoEditando) {
      setFormData({
        idEquipamento: equipamentoEditando.idEquipamento ?? "",
        nome: equipamentoEditando.nome ?? equipamentoEditando.Nome ?? "",
        tipo: equipamentoEditando.tipo ?? equipamentoEditando.Tipo ?? "",
        status: equipamentoEditando.status ?? equipamentoEditando.Status ?? "",
        localizacaoAtual:
          equipamentoEditando.localizacaoAtual ??
          equipamentoEditando.LocalizacaoAtual ??
          "",
      });
    }
  }, [equipamentoEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "nome") {
      newValue = newValue.replace(/\s+/g, " ").trimStart();
    }

    setFormData((p) => ({ ...p, [name]: newValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validações
    if (!formData.nome.trim()) {
      setMensagem({ tipo: "erro", texto: "Nome não pode ser vazio ou apenas espaços." });
      return;
    }

    if (!formData.tipo) {
      setMensagem({ tipo: "erro", texto: "Selecione uma categoria." });
      return;
    }

    if (!formData.status) {
      setMensagem({ tipo: "erro", texto: "Selecione um status." });
      return;
    }

    if (formData.status === "Em uso" && !formData.localizacaoAtual) {
      setMensagem({ tipo: "erro", texto: "Selecione a obra onde o equipamento está em uso." });
      return;
    }

    // Monta payload com chaves exatamente como o backend (.NET) espera
    const equipamentoPayload = {
      IdEquipamento: Number(formData.idEquipamento) || 0,
      Nome: formData.nome.trim(),
      Tipo: formData.tipo,
      Status: formData.status,
      LocalizacaoAtual:
        formData.status === "Em uso"
          ? Number(formData.localizacaoAtual)
          : null, // agora o banco aceita NULL
      Manutencoes: equipamentoEditando?.manutencoes ??
        equipamentoEditando?.Manutencoes ??
        [],
    };

    try {
      if (equipamentoEditando && equipamentoEditando.idEquipamento) {
        await updateEquipamento(equipamentoEditando.idEquipamento, equipamentoPayload);
        setMensagem({ tipo: "sucesso", texto: "Equipamento atualizado!" });
      } else {
        await createEquipamento(equipamentoPayload);
        setMensagem({ tipo: "sucesso", texto: "Equipamento cadastrado!" });
      }

      setFormData({ idEquipamento: "", nome: "", tipo: "", status: "", localizacaoAtual: "" });
      setEquipamentoEditando(null);
      onSalvar();
    } catch (error) {
      setMensagem({ tipo: "erro", texto: "Erro ao salvar." });
      console.error(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-lg shadow border border-construx-lightGray space-y-4"
    >
      <h2 className="text-xl font-semibold text-construx-darkGray">
        {equipamentoEditando ? "Editar Equipamento" : "Cadastrar Novo Equipamento"}
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {/* Nome */}
        <div>
          <label className="text-sm text-gray-700">Nome</label>
          <input
            required
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* Tipo */}
        <div>
          <label className="text-sm text-gray-700">Categoria</label>
          <select
            required
            name="tipo"
            value={formData.tipo}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          >
            <option value="">Selecione...</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="text-sm text-gray-700">Status</label>
          <select
            required
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          >
            <option value="">Selecione...</option>
            {statusList.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Localização */}
        <div>
          <label className="text-sm text-gray-700">Localização</label>
          {formData.status === "Em uso" ? (
            <select
              name="localizacaoAtual"
              value={formData.localizacaoAtual}
              onChange={handleChange}
              className="w-full p-2 border rounded mt-1"
              required
            >
              <option value="">Selecione a obra...</option>
              {obras.map((obra) => (
                <option key={obra.idObra} value={obra.idObra}>
                  {obra.nome}
                </option>
              ))}
            </select>
          ) : (
            <input
              name="localizacaoAtual"
              value={formData.localizacaoAtual}
              onChange={handleChange}
              className="w-full p-2 border rounded mt-1"
              disabled
              placeholder="Localização só é habilitada quando em uso"
            />
          )}
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        {equipamentoEditando && (
          <button
            type="button"
            onClick={() => {
              setEquipamentoEditando(null);
              setFormData({ idEquipamento: "", nome: "", tipo: "", status: "", localizacaoAtual: "" });
            }}
            className="px-4 py-2 bg-construx-red text-white rounded"
          >
            Cancelar
          </button>
        )}

        <button
          type="submit"
          className="px-4 py-2 bg-construx-green text-white rounded"
        >
          {equipamentoEditando ? "Atualizar" : "Cadastrar"}
        </button>
      </div>
    </form>
  );
}
