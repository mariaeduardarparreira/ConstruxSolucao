import React, { useEffect, useState } from "react";
import axios from "axios";
import MaterialForm from "../components/MaterialForm";
import MaterialTable from "../components/MaterialTable";

const API_URL = "http://localhost:5022/api/materiais";

export default function MateriaisPage() {
  const [materiais, setMateriais] = useState([]);

  const carregarMateriais = async () => {
    try {
      const response = await axios.get(API_URL);
      setMateriais(response.data);
    } catch (error) {
      console.error("Erro ao buscar materiais:", error);
    }
  };

  const excluirMaterial = async (id) => {
    if (window.confirm("Deseja realmente excluir este material?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        carregarMateriais();
      } catch (error) {
        console.error("Erro ao excluir material:", error);
      }
    }
  };

  useEffect(() => {
    carregarMateriais();
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-primary">Materiais</h1>
      <MaterialTable materiais={materiais} onExcluir={excluirMaterial} />
      <MaterialForm onMaterialCadastrado={carregarMateriais} />
    </div>
  );
}