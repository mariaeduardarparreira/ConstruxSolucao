import React, { useState } from "react";

const ObraForm = ({ onSave, onCancel, selectedObra }) => {
  const [obra, setObra] = useState(
    selectedObra || {
      nome: "",
      endereco: "",
      status: "Em andamento",
      dataInicio: "",
      dataFim: "",
      orcamento: "",
    }
  );

  const handleChange = (e) => {
    setObra({ ...obra, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(obra);
    setObra({
      nome: "",
      endereco: "",
      status: "Em andamento",
      dataInicio: "",
      dataFim: "",
      orcamento: "",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Cadastro de Nova Obra</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nome</label>
          <input
            type="text"
            name="nome"
            value={obra.nome}
            onChange={handleChange}
            placeholder="Nome da Obra"
            className="mt-1 w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Endereço</label>
          <input
            type="text"
            name="endereco"
            value={obra.endereco}
            onChange={handleChange}
            placeholder="Endereço da Obra"
            className="mt-1 w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Status</label>
          <select
            name="status"
            value={obra.status}
            onChange={handleChange}
            className="mt-1 w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
          >
            <option>Em andamento</option>
            <option>Concluída</option>
            <option>Parada</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Data Início</label>
            <input
              type="date"
              name="dataInicio"
              value={obra.dataInicio}
              onChange={handleChange}
              className="mt-1 w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Data Fim</label>
            <input
              type="date"
              name="dataFim"
              value={obra.dataFim}
              onChange={handleChange}
              className="mt-1 w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Orçamento (R$)</label>
          <input
            type="number"
            name="orcamento"
            value={obra.orcamento}
            onChange={handleChange}
            placeholder="R$ 0,00"
            className="mt-1 w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
          />
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
          >
            Salvar
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ObraForm;
