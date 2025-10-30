import React, { useState } from "react";

const ObraForm = ({ onSubmit }) => {
  const [obra, setObra] = useState({
    nome: "",
    localizacao: "",
    dataInicio: "",
    dataFim: "",
    status: "",
    orcamento: "",
  });

  const handleChange = (e) => {
    setObra({ ...obra, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(obra);
    setObra({
      nome: "",
      localizacao: "",
      dataInicio: "",
      dataFim: "",
      status: "",
      orcamento: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md grid grid-cols-2 gap-4"
    >
      <input
        type="text"
        name="nome"
        placeholder="Nome da obra"
        value={obra.nome}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded p-2"
      />

      <input
        type="text"
        name="localizacao"
        placeholder="Localização"
        value={obra.localizacao}
        onChange={handleChange}
        className="border border-gray-300 rounded p-2"
      />

      <input
        type="date"
        name="dataInicio"
        value={obra.dataInicio}
        onChange={handleChange}
        className="border border-gray-300 rounded p-2"
      />

      <input
        type="date"
        name="dataFim"
        value={obra.dataFim}
        onChange={handleChange}
        className="border border-gray-300 rounded p-2"
      />

      <input
        type="text"
        name="status"
        placeholder="Status"
        value={obra.status}
        onChange={handleChange}
        className="border border-gray-300 rounded p-2"
      />

      <input
        type="number"
        name="orcamento"
        placeholder="Orçamento (R$)"
        value={obra.orcamento}
        onChange={handleChange}
        className="border border-gray-300 rounded p-2"
      />

      <div className="col-span-2 flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded transition"
        >
          Cadastrar
        </button>
      </div>
    </form>
  );
};

export default ObraForm;
