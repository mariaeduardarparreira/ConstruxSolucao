import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5022/api", // sua porta confirmada
});

export default api;
