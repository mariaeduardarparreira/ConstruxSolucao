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

// services/api.js
let equipamentos = [
  { idEquipamento: 1, nome: "Betoneira", quantidade: 2, status: "Disponível" },
  { idEquipamento: 2, nome: "Furadeira", quantidade: 5, status: "Em uso" },
];

export const getEquipamentos = async () => {
  return { data: equipamentos };
};

export const createEquipamento = async (novo) => {
  novo.idEquipamento = equipamentos.length + 1;
  equipamentos.push(novo);
  return { data: novo };
};

export const updateEquipamento = async (id, atualizado) => {
  equipamentos = equipamentos.map((e) =>
    e.idEquipamento === id ? { ...e, ...atualizado } : e
  );
  return { data: atualizado };
};

export const deleteEquipamento = async (id) => {
  equipamentos = equipamentos.filter((e) => e.idEquipamento !== id);
  return { data: true };
};

let profissionais = [
  { idProfissional: 1, nome: "João Silva", funcao: "Engenheiro", telefone: "99999-9999" },
  { idProfissional: 2, nome: "Maria Souza", funcao: "Arquiteta", telefone: "98888-8888" },
];

export const getProfissionais = async () => ({ data: profissionais });

export const createProfissional = async (novo) => {
  novo.idProfissional = profissionais.length + 1;
  profissionais.push(novo);
  return { data: novo };
};

export const updateProfissional = async (id, atualizado) => {
  profissionais = profissionais.map((p) =>
    p.idProfissional === id ? { ...p, ...atualizado } : p
  );
  return { data: atualizado };
};

export const deleteProfissional = async (id) => {
  profissionais = profissionais.filter((p) => p.idProfissional !== id);
  return { data: true };
};

export default api;
