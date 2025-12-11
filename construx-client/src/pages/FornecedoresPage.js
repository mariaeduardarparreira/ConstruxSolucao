import React, { useState } from "react";
import FornecedorTable from "../components/Profissionais/Fornecedores/FornecedorTable";
import FornecedorForm from "../components/Profissionais/Fornecedores/FornecedorForm";

export default function FornecedoresPage() {
  const [editando, setEditando] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const recarregar = () => setRefresh(s => !s);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {mensagem && <div className="p-3 rounded">{mensagem.texto}</div>}

      <FornecedorTable refresh={refresh} onEditar={setEditando} />

      <FornecedorForm
        fornecedorEditando={editando}
        setFornecedorEditando={setEditando}
        onSalvar={recarregar}
        setMensagem={setMensagem}
      />
    </div>
  );
}
