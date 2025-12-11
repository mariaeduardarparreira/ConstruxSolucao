import React, { useState, useEffect } from "react";
import { createProfissional, updateProfissional } from "../../services/api";

const formatarCpfCnpj = (valor) => {
  valor = valor.replace(/\D/g, "");
  if (valor.length <= 11) {
    return valor
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  } else {
    return valor
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }
};

const formatarTelefone = (valor) => {
  valor = valor.replace(/\D/g, "");
  return valor
    .replace(/^(\d{2})(\d)/g, "($1) $2")
    .replace(/(\d{5})(\d{4})$/, "$1-$2");
};

function validarEmail(email) {
  if (!email) return false;
  const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return regex.test(email);
}

export default function ProfissionalForm({
  profissionalEditando,
  setProfissionalEditando,
  onSalvar,
  setMensagem,
}) {
  const [formData, setFormData] = useState({
    idProfissional: "",
    nome: "",
    cargo: "",
    cpf: "",
    email: "",
    telefone: "",
    dataContratacao: "",
    ativo: true,
  });

  useEffect(() => {
    if (profissionalEditando) {
      setFormData({
        idProfissional: Number(profissionalEditando.idProfissional ?? 0),
        nome: (profissionalEditando.nome ?? "").trim(),
        cargo: profissionalEditando.cargo ?? "",
        cpf: formatarCpfCnpj(profissionalEditando.cpf ?? ""),
        email: profissionalEditando.email ?? "",
        telefone: formatarTelefone(profissionalEditando.telefone ?? ""),
        dataContratacao:
          profissionalEditando.dataContratacao
            ? String(profissionalEditando.dataContratacao).split("T")[0]
            : "",
        ativo: Boolean(profissionalEditando.ativo ?? true),
      });
    } else {
      setFormData({
        idProfissional: "",
        nome: "",
        cargo: "",
        cpf: "",
        email: "",
        telefone: "",
        dataContratacao: "",
        ativo: true,
      });
    }
  }, [profissionalEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // normaliza espaços nas strings
    if (typeof newValue === "string") {
      newValue = newValue.replace(/\s+/g, " ").trimStart();
    }

    if (name === "cpf") {
      newValue = formatarCpfCnpj(newValue.slice(0, 18)); // limite de máscara
    }

    if (name === "telefone") {
      newValue = formatarTelefone(newValue.slice(0, 15));
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const resetarForm = () => {
    setFormData({
      idProfissional: "",
      nome: "",
      cargo: "",
      cpf: "",
      email: "",
      telefone: "",
      dataContratacao: "",
      ativo: true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nome.trim()) {
      setMensagem({ tipo: "erro", texto: "Nome não pode ser vazio ou apenas espaços." });
      return;
    }
    if (!validarEmail(formData.email)) {
      setMensagem({ tipo: "erro", texto: "E-mail inválido. Digite um endereço válido como nome@dominio.com." });
      return;
    }

    const payload = {
      idProfissional: profissionalEditando ? Number(formData.idProfissional) : 0,
      nome: formData.nome.trim(),
      cargo: formData.cargo?.trim() ?? "",
      cpf: formData.cpf ? formData.cpf.replace(/\D/g, "") : "",
      email: formData.email?.trim() ?? "",
      telefone: formData.telefone ? formData.telefone.replace(/\D/g, "") : "",
      dataContratacao: formData.dataContratacao
        ? new Date(formData.dataContratacao).toISOString()
        : null,
      ativo: Boolean(formData.ativo),
    };

    try {
      if (profissionalEditando) {
        await updateProfissional(Number(profissionalEditando.idProfissional), payload);
        setMensagem({ tipo: "sucesso", texto: "Profissional atualizado com sucesso!" });
      } else {
        await createProfissional(payload);
        setMensagem({ tipo: "sucesso", texto: "Profissional cadastrado com sucesso!" });
      }

      resetarForm();
      setProfissionalEditando(null);
      onSalvar?.();
    } catch (error) {
      console.error("Erro ao salvar profissional:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao salvar profissional." });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-4 border border-construx-lightGray">
      <h2 className="text-xl font-semibold text-construx-darkGray">
        {profissionalEditando ? "Editar Profissional" : "Cadastrar Novo Profissional"}
      </h2>

      <div className="grid grid-cols-2 gap-3 mt-3">
        <div>
          <label className="text-sm font-medium text-gray-700">Nome</label>
          <input
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
            placeholder="Nome completo"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Cargo</label>
          <select
            name="cargo"
            value={formData.cargo}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          >
            <option value="">Selecione...</option>
            <option value="Engenheiro">Engenheiro</option>
            <option value="Arquiteto">Arquiteto</option>
            <option value="Mestre de Obras">Mestre de Obras</option>
            <option value="Pedreiro">Pedreiro</option>
            <option value="Servente">Servente</option>
            <option value="Eletricista">Eletricista</option>
            <option value="Encanador">Encanador</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">CPF</label>
          <input
            name="cpf"
            value={formData.cpf}
            onChange={handleChange}
            maxLength={18}
            className="w-full p-2 border rounded mt-1"
            placeholder="000.000.000-00"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1"
            placeholder="email@exemplo.com"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Telefone</label>
          <input
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            maxLength={15}
            className="w-full p-2 border rounded mt-1"
            placeholder="(62) 99999-8888"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Data de contratação</label>
          <input
            type="date"
            name="dataContratacao"
            value={formData.dataContratacao}
            onChange={handleChange}
            className="w-full p-2 border rounded mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Status</label>
          <div className="flex gap-4 mt-1">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ativo"
                value="true"
                checked={formData.ativo === true}
                onChange={() => setFormData((prev) => ({ ...prev, ativo: true }))}
              />
              Ativo
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ativo"
                value="false"
                checked={formData.ativo === false}
                onChange={() => setFormData((prev) => ({ ...prev, ativo: false }))}
              />
              Inativo
            </label>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        {profissionalEditando && (
          <button
            type="button"
            onClick={() => {
              setProfissionalEditando(null);
              resetarForm();
            }}
            className="px-4 py-2 bg-construx-red text-white rounded"
          >
            Cancelar
          </button>
        )}
        <button type="submit" className="px-4 py-2 bg-construx-green text-white rounded">
          {profissionalEditando ? "Atualizar" : "Cadastrar"}
        </button>
      </div>
    </form>
  );
}
