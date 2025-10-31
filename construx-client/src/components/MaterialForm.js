import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5022/api/materiais";

export default function MaterialForm({ onMaterialCadastrado }) {
  const [nome, setNome] = useState("");
  const [unidade, setUnidade] = useState("");
  const [estoqueMinimo, setEstoqueMinimo] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const novoMaterial = { nome, unidade, estoqueMinimo: parseFloat(estoqueMinimo) };
      await axios.post(API_URL, novoMaterial);
      setNome("");
      setUnidade("");
      setEstoqueMinimo("");
      onMaterialCadastrado();
    } catch (error) {
      console.error("Erro ao cadastrar material:", error);
      alert("Erro ao cadastrar material. Verifique a API.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 w-full max-w-xl mx-auto mt-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Cadastro de Material
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Nome</label>
          <input
            type="text"
            placeholder="Nome da Obra"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Unidade</label>
          <input
            type="text"
            placeholder="Ex.: kg, litro, unidade"
            value={unidade}
            onChange={(e) => setUnidade(e.target.value)}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Estoque mínimo</label>
          <input
            type="number"
            placeholder="0"
            value={estoqueMinimo}
            onChange={(e) => setEstoqueMinimo(e.target.value)}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>

        <div className="flex justify-end space-x-2">
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm"
          >
            Salvar
          </button>
          <button
            type="button"
            onClick={() => {
              setNome("");
              setUnidade("");
              setEstoqueMinimo("");
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
