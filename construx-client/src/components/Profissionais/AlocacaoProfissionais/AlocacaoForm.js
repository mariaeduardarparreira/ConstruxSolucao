import React, { useEffect, useState } from "react";
import {
  createAlocacao,
  updateAlocacao,
  getObras,
  getProfissionais,
} from "../../../services/api";

const STATUS_OPTIONS = ["Ativo", "Inativo", "Pausado", "Concluído"];

const DEPARTAMENTOS = [
  "Engenharia",
  "Arquitetura",
  "Financeiro",
  "Compras",
  "Administrativo",
  "RH",
  "Operações",
  "Gerência",
];

export default function AlocacaoForm({
  alocacaoEditando,
  setAlocacaoEditando,
  onSalvar,
  setMensagem,
}) {
  const [formData, setFormData] = useState({
    idAloc: "",
    idProfissional: "",
    idObra: "",
    funcao: "",
    dataInicio: "",
    dataFim: "",
    status: "Ativo",
    valorHora: "",
    horasPrevistas: "",
    horasRealizadas: "",
    observacoes: "",
  });

  const [obras, setObras] = useState([]);
  const [profissionais, setProfissionais] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const carregar = async () => {
      try {
        const respObras = await getObras();
        setObras(respObras.data || []);
      } catch {
        setObras([]);
      }

      try {
        const respProfs = await getProfissionais();
        setProfissionais(respProfs.data || []);
      } catch {
        setProfissionais([]);
      }
    };

    carregar();
  }, []);

  useEffect(() => {
    if (alocacaoEditando) {
      const valorHoraRaw = alocacaoEditando.valorHora ?? null;
      const formatadoValorHora =
        valorHoraRaw !== null
          ? Number(valorHoraRaw)
              .toFixed(2)
              .replace(".", ",")
              .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
          : "";

      setFormData({
        idAloc: Number(alocacaoEditando?.idAloc ?? 0),
        idProfissional: alocacaoEditando.idProfissional ?? "",
        idObra: alocacaoEditando.idObra ?? "",
        funcao: alocacaoEditando.funcao || "",
        dataInicio: alocacaoEditando.dataInicio?.split("T")[0] ?? "",
        dataFim: alocacaoEditando.dataFim?.split("T")[0] ?? "",
        status: alocacaoEditando.status || "Ativo",
        valorHora: formatadoValorHora,
        horasPrevistas:
          alocacaoEditando.horasPrevistas != null
            ? String(alocacaoEditando.horasPrevistas)
            : "",
        horasRealizadas:
          alocacaoEditando.horasRealizadas != null
            ? String(alocacaoEditando.horasRealizadas)
            : "",
        observacoes: alocacaoEditando.observacoes || "",
      });
      setErrors({});
    }
  }, [alocacaoEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "funcao") {
      setFormData((prev) => ({ ...prev, funcao: value }));
      setErrors((prev) => ({ ...prev, funcao: undefined }));
      return;
    }

    if (["observacoes"].includes(name)) {
      setFormData((prev) => ({ ...prev, [name]: value }));
      return;
    }

    if (["horasPrevistas", "horasRealizadas"].includes(name)) {
      setFormData((prev) => ({ ...prev, [name]: value.replace(/\D/g, "") }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleValorHoraChange = (e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (!valor) {
      setFormData((prev) => ({ ...prev, valorHora: "" }));
      return;
    }
    const numero = (parseInt(valor, 10) / 100).toFixed(2);
    const formatado = numero
      .toString()
      .replace(".", ",")
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    setFormData((prev) => ({ ...prev, valorHora: formatado }));
  };

  const validate = () => {
    const e = {};
    if (!formData.idProfissional)
      e.idProfissional = "Selecione um profissional.";
    if (!formData.idObra) e.idObra = "Selecione uma obra.";
    if (!formData.funcao) e.funcao = "Selecione um departamento.";

    if (formData.dataInicio && formData.dataFim) {
      if (new Date(formData.dataFim) < new Date(formData.dataInicio))
        e.dataFim = "Data fim não pode ser anterior à data início.";
    }

    if (formData.valorHora) {
      const v = Number(
        formData.valorHora.replace(/\./g, "").replace(",", ".")
      );
      if (isNaN(v) || v < 0) e.valorHora = "Valor hora inválido.";
    }

    if (formData.horasPrevistas) {
      const v = parseInt(formData.horasPrevistas, 10);
      if (isNaN(v) || v < 0) e.horasPrevistas = "Valor inválido.";
    }

    if (formData.horasRealizadas) {
      const v = parseInt(formData.horasRealizadas, 10);
      if (isNaN(v) || v < 0) e.horasRealizadas = "Valor inválido.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setMensagem({ tipo: "erro", texto: "Corrija os erros do formulário." });
      return;
    }

    const payload = {
      idAloc: alocacaoEditando ? Number(formData.idAloc) : 0,
      idProfissional: Number(formData.idProfissional),
      idObra: Number(formData.idObra),
      funcao: formData.funcao, // 🔹 Departamento enviado como funcao
      dataInicio: formData.dataInicio || null,
      dataFim: formData.dataFim || null,
      status: formData.status,
      valorHora:
        formData.valorHora !== ""
          ? parseFloat(formData.valorHora.replace(/\./g, "").replace(",", "."))
          : null,
      horasPrevistas:
        formData.horasPrevistas !== ""
          ? parseInt(formData.horasPrevistas, 10)
          : null,
      horasRealizadas:
        formData.horasRealizadas !== ""
          ? parseInt(formData.horasRealizadas, 10)
          : null,
      observacoes: formData.observacoes,
    };

    try {
      if (alocacaoEditando) {
        await updateAlocacao(alocacaoEditando.idAloc, payload);
        setMensagem({ tipo: "sucesso", texto: "Alocação atualizada!" });
      } else {
        await createAlocacao(payload);
        setMensagem({ tipo: "sucesso", texto: "Alocação criada!" });
      }

      setFormData({
        idAloc: "",
        idProfissional: "",
        idObra: "",
        funcao: "",
        dataInicio: "",
        dataFim: "",
        status: "Ativo",
        valorHora: "",
        horasPrevistas: "",
        horasRealizadas: "",
        observacoes: "",
      });

      setAlocacaoEditando(null);
      onSalvar();
    } catch (err) {
      console.error(err);
      setMensagem({ tipo: "erro", texto: "Erro ao salvar alocação." });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold text-construx-darkGray">
        {alocacaoEditando ? "Editar Alocação" : "Cadastrar Nova Alocação"}
      </h2>

      <div className="grid grid-cols-2 gap-3 mt-3">
        <div>
          <label className="block mb-1">Profissional</label>
          <select
            name="idProfissional"
            value={formData.idProfissional}
            onChange={handleChange}
            className={`w-full p-2 border rounded ${
              errors.idProfissional ? "border-red-500" : ""
            }`}
          >
            <option value="">Selecione...</option>
            {profissionais.map((p) => (
              <option key={p.idProfissional} value={p.idProfissional}>
                {p.nome}
              </option>
            ))}
          </select>
          {errors.idProfissional && (
            <p className="text-red-500 text-sm mt-1">{errors.idProfissional}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Obra</label>
          <select
            name="idObra"
            value={formData.idObra}
            onChange={handleChange}
            className={`w-full p-2 border rounded ${
              errors.idObra ? "border-red-500" : ""
            }`}
          >
            <option value="">Selecione...</option>
            {obras.map((o) => (
              <option key={o.idObra} value={o.idObra}>
                {o.nome}
              </option>
            ))}
          </select>
          {errors.idObra && (
            <p className="text-red-500 text-sm mt-1">{errors.idObra}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Departamento</label>
          <select
            name="funcao"
            value={formData.funcao}
            onChange={handleChange}
            className={`w-full p-2 border rounded ${
              errors.funcao ? "border-red-500" : ""
            }`}
          >
            <option value="">Selecione...</option>
            {DEPARTAMENTOS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          {errors.funcao && (
            <p className="text-red-500 text-sm mt-1">{errors.funcao}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Data Início</label>
          <input
            type="date"
            name="dataInicio"
            value={formData.dataInicio}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block mb-1">Data Fim</label>
          <input
            type="date"
            name="dataFim"
            value={formData.dataFim}
            onChange={handleChange}
            className={`w-full p-2 border rounded ${
              errors.dataFim ? "border-red-500" : ""
            }`}
          />
          {errors.dataFim && (
            <p className="text-red-500 text-sm mt-1">{errors.dataFim}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1">Valor Hora (R$)</label>
          <input
            type="text"
            name="valorHora"
            value={formData.valorHora}
            onChange={handleValorHoraChange}
            className="w-full p-2 border rounded text-right"
            placeholder="0,00"
          />
        </div>

        <div>
          <label className="block mb-1">Horas Previstas</label>
          <input
            type="text"
            name="horasPrevistas"
            value={formData.horasPrevistas}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="0"
          />
        </div>

        <div>
          <label className="block mb-1">Horas Realizadas</label>
          <input
            type="text"
            name="horasRealizadas"
            value={formData.horasRealizadas}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="0"
          />
        </div>

        <div className="col-span-2">
          <label className="block mb-1">Observações</label>
          <textarea
            name="observacoes"
            value={formData.observacoes}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-3">
        {alocacaoEditando && (
          <button
            type="button"
            onClick={() => {
              setAlocacaoEditando(null);
              setFormData({
                idAloc: "",
                idProfissional: "",
                idObra: "",
                funcao: "",
                dataInicio: "",
                dataFim: "",
                status: "Ativo",
                valorHora: "",
                horasPrevistas: "",
                horasRealizadas: "",
                observacoes: "",
              });
              setErrors({});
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
          {alocacaoEditando ? "Atualizar" : "Cadastrar"}
        </button>
      </div>
    </form>
  );
}
