// components/Equipamentos/EquipamentoForm.js
import React, { useState } from "react";
import { createEquipamento } from "../../services/api";

export default function EquipamentoForm({ onCadastrado }) {
  const [form, setForm] = useState({ nome: "", quantidade: "", status: "Disponível" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createEquipamento(form);
    setForm({ nome: "", quantidade: "", status: "Disponível" });
    if (onCadastrado) onCadastrado();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-lg shadow border border-construx-lightGray space-y-4">
      <h2 className="text-xl font-semibold text-construx-darkGray">Cadastro de Equipamento</h2>

      <div>
        <label className="text-sm font-medium text-gray-700">Nome</label>
        <input
          type="text"
          name="nome"
          value={form.nome}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">Quantidade</label>
        <input
          type="number"
          name="quantidade"
          value={form.quantidade}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">Status</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-2 border rounded mt-1"
        >
          <option>Disponível</option>
          <option>Em uso</option>
          <option>Em manutenção</option>
        </select>
      </div>

      <button type="submit" className="px-4 py-2 rounded bg-construx-green text-white">
        Salvar
      </button>
    </form>
  );
}
