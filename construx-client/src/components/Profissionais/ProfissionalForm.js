import React, { useState } from "react";
import { createProfissional } from "../../services/api";

export default function ProfissionalForm({ onCadastrado }) {
  const [form, setForm] = useState({ nome: "", funcao: "", telefone: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProfissional(form);
    setForm({ nome: "", funcao: "", telefone: "" });
    if (onCadastrado) onCadastrado();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-lg shadow border space-y-4">
      <h2 className="text-xl font-semibold text-gray-700">Cadastro de Profissional</h2>
      
      <input type="text" name="nome" value={form.nome} onChange={handleChange} placeholder="Nome" required className="w-full p-2 border rounded"/>
      <input type="text" name="funcao" value={form.funcao} onChange={handleChange} placeholder="Função" required className="w-full p-2 border rounded"/>
      <input type="text" name="telefone" value={form.telefone} onChange={handleChange} placeholder="Telefone" required className="w-full p-2 border rounded"/>
      
      <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Salvar</button>
    </form>
  );
}
