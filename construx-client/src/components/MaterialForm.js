import React, { useState, useEffect } from "react";
import { createMaterial, updateMaterial } from "../services/api";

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

  // Carregar dados no modo edição
  useEffect(() => {
    if (materialEditando) {

      const valorCusto = materialEditando.custo ?? materialEditando.custo ?? 0;

      // Formatar para BRL
      const formatado = Number(valorCusto)
        .toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

      setFormData({
        idMaterial: Number(materialEditando.idMaterial),
        nome: materialEditando.nome ?? materialEditando.nome ?? "",
        descricao: materialEditando.descricao ?? materialEditando.descricao ?? "",
        unidadeMedida: materialEditando.unidadeMedida ?? materialEditando.unidadeMedida ?? "",
        estoqueMinimo: materialEditando.estoqueMinimo ?? materialEditando.estoqueMinimo ?? 0,
        qtdEstoque: materialEditando.qtdEstoque ?? materialEditando.qtdEstoque ?? 0,
        custo: formatado,
      });
    }
  }, [materialEditando]);

  // Controle dos inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "custo") {
      const somenteNumeros = value.replace(/[^\d]/g, "");
      const formatado = (Number(somenteNumeros) / 100).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
      });

      setFormData((prev) => ({ ...prev, custo: formatado }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Enviar formulário
  const handleSubmit = async (e) => {
    e.preventDefault();

    const materialPayload = {
      idMaterial: Number(formData.idMaterial),
      nome: formData.nome,
      descricao: formData.descricao,
      unidadeMedida: formData.unidadeMedida,
      estoqueMinimo: Number(formData.estoqueMinimo),
      qtdEstoque: Number(formData.qtdEstoque),
      custo: parseFloat(
        (formData.custo || "0").replace(/\./g, "").replace(",", ".")
      ),
      movimentacoes: materialEditando?.movimentacoes ?? []
    };

    try {
      if (materialEditando) {
        await updateMaterial(materialEditando.idMaterial, materialPayload);
        setMensagem({
          tipo: "sucesso",
          texto: "Material atualizado com sucesso!",
        });
      } else {
        await createMaterial(materialPayload);
        setMensagem({
          tipo: "sucesso",
          texto: "Material cadastrado com sucesso!",
        });
      }

      // Reset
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
          <label className="text-sm font-medium text-gray-700">
            Unidade de Medida
          </label>
          <input
            name="unidadeMedida"
            value={formData.unidadeMedida}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Estoque Mínimo
          </label>
          <input
            type="number"
            name="estoqueMinimo"
            value={formData.estoqueMinimo}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Quantidade em Estoque
          </label>
          <input
            type="number"
            name="qtdEstoque"
            value={formData.qtdEstoque}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Custo (R$)</label>
          <input
            type="text"
            name="custo"
            value={formData.custo}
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

              setFormData((prev) => ({ ...prev, custo: formatado }));
            }}
            className="w-full p-2 border rounded mt-1 text-right"
          />
        </div>

      </div>

      <div className="flex gap-3 justify-end">
        {materialEditando &&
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
        }

        <button
          type="submit"
          className="px-4 py-2 rounded bg-construx-green text-white"
        >
          {materialEditando ? "Atualizar" : "Cadastrar"}
        </button>
      </div>
    </form>
  );
}
