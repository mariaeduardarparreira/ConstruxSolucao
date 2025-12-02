import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ObrasPage from "./pages/ObrasPage";
import MateriaisPage from "./pages/MateriaisPage";
import EquipamentosPage from "./components/Equipamentos/EquipamentosPage";
import ProfissionaisPage from "./components/Profissionais/ProfissionaisPage";
import RelatoriosPage from "./components/Relatorios/RelatoriosPage";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<ObrasPage />} />
          <Route path="/materiais" element={<MateriaisPage />} />
          <Route path="/equipamentos" element={<EquipamentosPage />} />
          <Route path="/profissionais" element={<ProfissionaisPage />} />
          <Route path="/relatorios" element={<RelatoriosPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
