import React, { useState, useEffect } from "react";
import axios from "axios";
import ObraForm from "../components/ObraForm";
import ObraTable from "../components/ObraTable";

export default function ObrasPage() {
  const [obras, setObras] = useState([]);

  const carregarObras = async () => {
    try {
      const response = await axios.get("http://localhost:5022/api/obras");
      setObras(response.data);
    } catch (error) {
      console.error("Erro ao buscar obras:", error);
    }
  };

  useEffect(() => {
    carregarObras();
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-primary">Obras</h1>
      <ObraTable obras={obras} />
      <ObraForm onSalvar={carregarObras} />
    </div>
  );
}