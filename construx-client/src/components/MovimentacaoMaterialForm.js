import React, { useState, useEffect } from "react";
import { getObras, getMateriais, createMovimentacao } from "../services/api";

export default function MovimentacaoMaterialForm() {
  const [obras, setObras] = useState([]);
  const [materiais, setMateriais] = useState([]);

  const [formData, setFormData] = useState({
    idObra: "",
    idMaterial: "",
    tipo: "Entrada",
    quantidade: 0,
    data: new Date().toISOString().split("T")[0], // DATA DE HOJE
    observacao: ""
  });

  const [mensagem, setMensagem] = useState(null);

  useEffect(() => {
    async function carregarDados() {
      try {
        const obrasRes = await getObras();
        const matRes = await getMateriais();
        setObras(obrasRes.data);
        setMateriais(matRes.data);
      } catch (err) {
        console.error("Erro ao carregar dados:", err);
      }
    }
    carregarDados();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      tipo: formData.tipo,
      quantidade: Number(formData.quantidade),
      data: formData.data,
      idMaterial: Number(formData.idMaterial),
      idObra: Number(formData.idObra),
      observacao: formData.observacao || ""
    };

console.log("PAYLOAD ENVIADO:", payload);

    try {
      await createMovimentacao(payload);
      setMensagem({ tipo: "sucesso", texto: "Movimentação registrada com sucesso!" });

      // Resetando o formulário
      setFormData({
        idObra: "",
        idMaterial: "",
        tipo: "Entrada",
        quantidade: 0,
        observacao: ""
      });

    } catch (error) {
      console.error("Erro ao registrar movimentação:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao registrar movimentação." });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-lg shadow border border-construx-lightGray space-y-4">
      <h2 className="text-xl font-semibold text-construx-darkGray">Locação de Material</h2>

      {mensagem && (
        <div
          className={`p-3 rounded text-center ${
            mensagem.tipo === "sucesso"
              ? "bg-green-100 text-green-700 border border-green-400"
              : "bg-red-100 text-red-700 border border-red-400"
          }`}
        >
          {mensagem.texto}
        </div>
      )}

      <div className="space-y-4">

        {/* Obras */}
        <div>
          <label className="text-sm font-medium text-gray-700">Seleção de Obra</label>
          <select
            name="idObra"
            value={formData.idObra}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          >
            <option value="">Selecione...</option>
            {obras.map((o) => (
              <option key={o.idObra} value={o.idObra}>
                {o.nome}
              </option>
            ))}
          </select>
        </div>

        {/* Materiais */}
        <div>
          <label className="text-sm font-medium text-gray-700">Seleção de Material</label>
          <select
            name="idMaterial"
            value={formData.idMaterial}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          >
            <option value="">Selecione...</option>
            {materiais.map((m) => (
              <option key={m.idMaterial} value={m.idMaterial}>
                {m.nome}
              </option>
            ))}
          </select>
        </div>

        {/* Tipo */}
        <div>
          <label className="text-sm font-medium text-gray-700">Tipo</label>
          <div className="flex items-center gap-6 mt-1">
            <label>
              <input
                type="radio"
                name="tipo"
                value="Entrada"
                checked={formData.tipo === "Entrada"}
                onChange={handleChange}
              />{" "}
              Entrada
            </label>

            <label>
              <input
                type="radio"
                name="tipo"
                value="Saida"
                checked={formData.tipo === "Saida"}
                onChange={handleChange}
              />{" "}
              Saída
            </label>
          </div>
        </div>

        {/* Quantidade */}
        <div>
          <label className="text-sm font-medium text-gray-700">Quantidade</label>
          <input
            type="number"
            name="quantidade"
            min="1"
            value={formData.quantidade}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        {/* Observação */}
        <div>
          <label className="text-sm font-medium text-gray-700">Observação (opcional)</label>
          <input
            type="text"
            name="observacao"
            value={formData.observacao}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
            placeholder="Digite uma observação..."
          />
        </div>

        {/* Botões */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() =>
              setFormData({
                idObra: "",
                idMaterial: "",
                tipo: "Entrada",
                quantidade: 0,
                data: new Date().toISOString().split("T")[0],
                observacao: ""
              })
            }
            className="px-4 py-2 rounded bg-construx-red text-white"
          >
            Cancelar
          </button>

          <button type="submit" className="px-4 py-2 rounded bg-construx-green text-white">
            Registrar
          </button>
        </div>
      </div>
    </form>
  );
}
