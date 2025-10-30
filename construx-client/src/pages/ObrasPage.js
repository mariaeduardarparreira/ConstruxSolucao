import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import ObraForm from "../components/ObraForm";

const ObrasPage = () => {
  const [obras, setObras] = useState([]);

  const carregarObras = async () => {
    try {
      const resposta = await axios.get("http://localhost:5022/api/obras");
      setObras(resposta.data);
    } catch (erro) {
      console.error("Erro ao carregar obras:", erro);
    }
  };

  const adicionarObra = async (novaObra) => {
    try {
      await axios.post("http://localhost:5022/api/obras", novaObra);
      carregarObras();
    } catch (erro) {
      console.error("Erro ao cadastrar obra:", erro);
    }
  };

  useEffect(() => {
    carregarObras();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Obras Cadastradas
        </h2>

        <ObraForm onSubmit={adicionarObra} />

        <div className="mt-8 bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full text-left text-sm text-gray-600">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4">Nome</th>
                <th className="py-3 px-4">Localização</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Orçamento</th>
                <th className="py-3 px-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              {obras.map((obra) => (
                <tr key={obra.idObra} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{obra.nome}</td>
                  <td className="py-2 px-4">{obra.localizacao}</td>
                  <td className="py-2 px-4">{obra.status}</td>
                  <td className="py-2 px-4">R$ {obra.orcamento}</td>
                  <td className="py-2 px-4 space-x-2">
                    <button className="text-blue-600 hover:underline">Editar</button>
                    <button className="text-red-600 hover:underline">Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {obras.length === 0 && (
            <p className="p-4 text-gray-500 text-center">
              Nenhuma obra cadastrada.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ObrasPage;
