import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5022/api", 
  headers: {
    "Content-Type": "application/json",
  },
});

// Obras
export const getObras = () => api.get("/obras");
export const createObra = (obra) => api.post("/obras", obra);
export const updateObra = (idObra, obra) => api.put(`/obras/${idObra}`, obra);
export const deleteObra = (idObra) => api.delete(`/obras/${idObra}`);

// Materiais
export const getMateriais = () => api.get("/materiais");
export const createMaterial = (material) => api.post("/materiais", material);
export const updateMaterial = (idMaterial, material) => api.put(`/materiais/${idMaterial}`, material);
export const deleteMaterial = (idMaterial) => api.delete(`/materiais/${idMaterial}`);

// Movimentações de Materiais
export const getMovimentacoes = () => api.get("/movimentosMateriais");
export const createMovimentacao = (mov) => api.post("/movimentosMateriais", mov);

// Equipamentos
export const getEquipamentos = () => api.get("/equipamento");
export const createEquipamento = (eq) => api.post("/equipamento", eq);
export const updateEquipamento = (id, eq) => api.put(`/equipamento/${id}`, eq);
export const deleteEquipamento = (id) => api.delete(`/equipamento/${id}`);

// Manutenções
export const getManutencoes = (idEquipamento) => api.get(`/equipamento/${idEquipamento}/manutencoes`);
export const agendarManutencao = (manutencao) => api.post("/manutencao", manutencao);
export const atualizarManutencao = (id, manutencao) => api.put(`/manutencao/${id}`, manutencao);

// Profissionais
export const getProfissionais = () => api.get("/profissional");
export const createProfissional = (p) => api.post("/profissional", p);
export const updateProfissional = (id, p) => api.put(`/profissional/${id}`, p);
export const deleteProfissional = (id) => api.delete(`/profissional/${id}`);

// Alocacoes
export const getAlocacoes = () => api.get("/Alocacoes");
export const getAlocacaoPorId = (id) => api.get(`/Alocacoes/${id}`);
export const createAlocacao = (a) => api.post("/Alocacoes", a);
export const updateAlocacao = (id, a) => api.put(`/Alocacoes/${id}`, a);
export const deleteAlocacao = (id) => api.delete(`/Alocacoes/${id}`);

// Fornecedores
export const getFornecedores = () => api.get("/fornecedor");
export const createFornecedor = (f) => api.post("/fornecedor", f);
export const updateFornecedor = (id, f) => api.put(`/fornecedor/${id}`, f);
export const deleteFornecedor = (id) => api.delete(`/fornecedor/${id}`);

// Relatório
export const getModel = (entidade, params = {}) =>
  api.get("/Relatorio/model", { params: { entidade, ...params } });

export const exportModelCSV = (entidade, params = {}) =>
  api.get("/Relatorio/model/csv", {
    params: { entidade, ...params },
    responseType: "arraybuffer",
  });

export const exportModelPDF = (entidade, params = {}) =>
  api.get("/Relatorio/model/pdf", {
    params: { entidade, ...params },
    responseType: "arraybuffer",
  });

export default api;
