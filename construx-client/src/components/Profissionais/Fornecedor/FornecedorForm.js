import React, { useEffect, useState } from "react";
import { createFornecedor, updateFornecedor } from "../../../services/api";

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

// Validação de email
function validarEmail(email) {
  if (!email) return false;
  const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return regex.test(email);
}

export default function FornecedorForm({
  fornecedorEditando,
  setFornecedorEditando,
  onSalvar,
  setMensagem,
}) {
  const [formData, setFormData] = useState({
    nome: "",
    cnpj: "",
    servicoMaterial: "",
    contato: "",
    email: "",
    telefone: "",
    endereco: "",
    ativo: true,
  });

  useEffect(() => {
    if (fornecedorEditando) {
      setFormData({
        nome: fornecedorEditando.nome || "",
        cnpj: formatarCpfCnpj(fornecedorEditando.cnpj || ""),
        servicoMaterial: fornecedorEditando.servicoMaterial || "",
        contato: formatarTelefone(fornecedorEditando.contato || ""),
        email: fornecedorEditando.email || "",
        telefone: formatarTelefone(fornecedorEditando.telefone || ""),
        endereco: fornecedorEditando.endereco || "",
        ativo: fornecedorEditando.ativo ?? true,
      });
    }
  }, [fornecedorEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (typeof newValue === "string") {
      newValue = newValue.replace(/\s+/g, " ").trimStart();
    }

    if (name === "cnpj") newValue = formatarCpfCnpj(newValue.slice(0, 18));
    if (name === "telefone") newValue = formatarTelefone(newValue.slice(0, 15));
    if (name === "contato") newValue = formatarTelefone(newValue.slice(0, 15));

    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  // Resetar form
  const resetarForm = () => {
    setFormData({
      nome: "",
      cnpj: "",
      servicoMaterial: "",
      contato: "",
      email: "",
      telefone: "",
      endereco: "",
      ativo: true,
    });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nome.trim()) {
      setMensagem({ tipo: "erro", texto: "Nome não pode ser vazio." });
      return;
    }

    if (!validarEmail(formData.email)) {
      setMensagem({
        tipo: "erro",
        texto: "E-mail inválido. Digite algo como nome@dominio.com.",
      });
      return;
    }

    // preparar payload
    const payload = {
      ...formData,
      cnpj: formData.cnpj.replace(/\D/g, ""),
      telefone: formData.telefone.replace(/\D/g, ""),
      contato: formData.contato.replace(/\D/g, ""),
    };

    try {
      if (fornecedorEditando) {
        await updateFornecedor(fornecedorEditando.idFornecedor, payload);
        setMensagem({ tipo: "sucesso", texto: "Fornecedor atualizado com sucesso!" });
      } else {
        await createFornecedor(payload);
        setMensagem({ tipo: "sucesso", texto: "Fornecedor cadastrado com sucesso!" });
      }

      resetarForm();
      setFornecedorEditando(null);
      onSalvar();

    } catch (err) {
      console.error(err);
      setMensagem({ tipo: "erro", texto: "Erro ao salvar fornecedor." });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold text-construx-darkGray">
        {fornecedorEditando ? "Editar Fornecedor" : "Cadastrar Fornecedor"}
      </h2>

      <div className="grid grid-cols-2 gap-3 mt-3">

        <div>
          <label>Nome</label>
          <input
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label>CNPJ</label>
          <input
            name="cnpj"
            value={formData.cnpj}
            onChange={handleChange}
            maxLength={18}
            className="w-full p-2 border rounded"
            placeholder="00.000.000/0000-00"
          />
        </div>

        <div>
          <label>Serviço/Material</label>
          <select
            name="servicoMaterial"
            value={formData.servicoMaterial}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="">Selecione...</option>
            <option value="Concreto">Concreto</option>
            <option value="Aço">Aço</option>
            <option value="Madeira">Madeira</option>
            <option value="Ferramentas">Ferramentas</option>
            <option value="Serviço de Transporte">Serviço de Transporte</option>
            <option value="Serviço de Limpeza">Serviço de Limpeza</option>
            <option value="Serviço de Segurança">Serviço de Segurança</option>
          </select>
        </div>

        <div>
          <label>Contato</label>
          <input
            name="contato"
            value={formData.contato}
            onChange={handleChange}
            maxLength={15}
            className="w-full p-2 border rounded"
            placeholder="(62) 99999-8888"
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="email@exemplo.com"
          />
        </div>

        <div>
          <label>Telefone</label>
          <input
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            maxLength={15}
            className="w-full p-2 border rounded"
            placeholder="(62) 99999-8888"
          />
        </div>

        <div className="col-span-2">
          <label>Endereço</label>
          <input
            name="endereco"
            value={formData.endereco}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="col-span-2">
          <label className="text-sm text-gray-700">Status</label>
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

      <div className="flex justify-end gap-2 mt-3">

        {fornecedorEditando && (
          <button
            type="button"
            onClick={() => {
              setFornecedorEditando(null);
              resetarForm();
            }}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Cancelar
          </button>
        )}

        <button
          type="submit"
          className="px-4 py-2 bg-construx-green text-white rounded"
        >
          {fornecedorEditando ? "Salvar" : "Cadastrar"}
        </button>
      </div>
    </form>
  );
}
