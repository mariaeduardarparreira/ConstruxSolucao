import React, { useState, useEffect } from "react";
import { createMaterial, updateMaterial } from "../../services/api";

export default function MaterialForm({
  onSalvar,
  materialEditando,
  setMaterialEditando,
  setMensagem,
}) {
  const [formData, setFormData] = useState({
    idMaterial: "",
    nome: "",
    descricao: "",
    unidadeMedida: "",
    estoqueMinimo: 0,
    qtdEstoque: 0,
    custo: "",
  });

  useEffect(() => {
    if (materialEditando) {
      const valorCusto = materialEditando.custo ?? 0;

      const formatado = Number(valorCusto)
        .toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

      setFormData({
        idMaterial: Number(materialEditando.idMaterial),
        nome: materialEditando.nome || "",
        descricao: materialEditando.descricao || "",
        unidadeMedida: materialEditando.unidadeMedida || "",
        estoqueMinimo: materialEditando.estoqueMinimo || 0,
        qtdEstoque: materialEditando.qtdEstoque || 0,
        custo: formatado,
      });
    }
  }, [materialEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (["nome", "descricao"].includes(name)) {
      newValue = newValue.replace(/\s+/g, " ").trimStart();
    }

    if (name === "custo") {
      let valor = value.replace(/\D/g, "");
      if (!valor) {
        setFormData((prev) => ({ ...prev, custo: "" }));
        return;
      }
      const numero = (parseInt(valor, 10) / 100).toFixed(2);
      const formatado = numero
        .toString()
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      setFormData((prev) => ({ ...prev, custo: formatado }));
      return;
    }

    if (["estoqueMinimo", "qtdEstoque"].includes(name)) {
      newValue = newValue.replace(/\D/g, "");
      newValue = newValue ? parseInt(newValue, 10) : 0;
    }

    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nome.trim()) {
      setMensagem({ tipo: "erro", texto: "Nome não pode ser vazio ou apenas espaços." });
      return;
    }

    if (!formData.unidadeMedida.trim()) {
      setMensagem({ tipo: "erro", texto: "Selecione uma unidade de medida." });
      return;
    }

    if (formData.estoqueMinimo < 0) {
      setMensagem({ tipo: "erro", texto: "Estoque mínimo não pode ser negativo." });
      return;
    }

    if (formData.qtdEstoque < 0) {
      setMensagem({ tipo: "erro", texto: "Quantidade em estoque não pode ser negativa." });
      return;
    }

    if (!formData.custo) {
      setMensagem({ tipo: "erro", texto: "Informe o custo do material." });
      return;
    }

    const materialPayload = {
      idMaterial: Number(formData.idMaterial),
      nome: formData.nome.trim(),
      descricao: formData.descricao.trim(),
      unidadeMedida: formData.unidadeMedida.trim(),
      estoqueMinimo: Number(formData.estoqueMinimo),
      qtdEstoque: Number(formData.qtdEstoque),
      custo: parseFloat((formData.custo || "0").replace(/\./g, "").replace(",", ".")),
      movimentacoes: materialEditando?.movimentacoes ?? [],
    };

    try {
      if (materialEditando) {
        await updateMaterial(materialEditando.idMaterial, materialPayload);
        setMensagem({ tipo: "sucesso", texto: "Material atualizado com sucesso!" });
      } else {
        await createMaterial(materialPayload);
        setMensagem({ tipo: "sucesso", texto: "Material cadastrado com sucesso!" });
      }

      setFormData({
        nome: "",
        descricao: "",
        unidadeMedida: "",
        estoqueMinimo: 0,
        qtdEstoque: 0,
        custo: "",
      });

      setMaterialEditando(null);
      onSalvar();
    } catch (error) {
      console.error("Erro ao salvar material:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao salvar material." });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-lg shadow space-y-4 border border-construx-lightGray"
    >
      <h2 className="text-xl font-semibold text-construx-darkGray">
        {materialEditando ? "Editar Material" : "Cadastrar Novo Material"}
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">Nome</label>
          <input
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Descrição</label>
          <input
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Unidade de Medida</label>
          <select
            name="unidadeMedida"
            value={formData.unidadeMedida}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          >
            <option value="">Selecione...</option>
            <option value="Kg">Kg</option>
            <option value="m²">m²</option>
            <option value="Litro">Litro</option>
            <option value="Unidade">Unidade</option>
            <option value="Caixa">Caixa</option>
            <option value="Pacote">Pacote</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Estoque Mínimo</label>
          <input
            type="text"
            name="estoqueMinimo"
            value={formData.estoqueMinimo}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
            placeholder="0"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Quantidade em Estoque</label>
          <input
            type="text"
            name="qtdEstoque"
            value={formData.qtdEstoque}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
            placeholder="0"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Custo (R$)</label>
          <input
            type="text"
            name="custo"
            value={formData.custo}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1 text-right"
            placeholder="0,00"
          />
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        {materialEditando && (
          <button
            type="button"
            onClick={() => {
              setMaterialEditando(null);
              setFormData({
                nome: "",
                descricao: "",
                unidadeMedida: "",
                estoqueMinimo: 0,
                qtdEstoque: 0,
                custo: "",
              });
            }}
            className="px-4 py-2 rounded bg-construx-red text-white"
          >
            Cancelar
          </button>
        )}

        <button type="submit" className="px-4 py-2 rounded bg-construx-green text-white">
          {materialEditando ? "Atualizar" : "Cadastrar"}
        </button>
      </div>
    </form>
  );
}