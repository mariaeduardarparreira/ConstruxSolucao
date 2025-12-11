import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/LayoutBase/Layout";
import ObrasPage from "./pages/ObrasPage";
import MateriaisPage from "./pages/MateriaisPage";
import EquipamentosPage from "./pages/EquipamentosPage";
import ProfissionaisPage from "./pages/ProfissionaisPage";
import RelatoriosPage from "./pages/RelatoriosPage";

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
