import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ObrasPage from "./pages/ObrasPage";
import MateriaisPage from "./pages/MateriaisPage";
//import EquipamentosPage from "./pages/EquipamentosPage";
//import ProfissionaisPage from "./pages/ProfissionaisPage";
//import RelatoriosPage from "./pages/RelatoriosPage";

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <Sidebar />

        {/* Conteúdo principal */}
        <main className="flex-1 flex flex-col">
          {/* Header */}
          <header className="flex items-center justify-between bg-white shadow px-6 h-16">
            <h1 className="font-semibold text-lg text-gray-800">Painel</h1>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">Maria Eduarda</span>
              <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                Sair
              </button>
            </div>
          </header>

          {/* Área de conteúdo */}
          <div className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<ObrasPage />} />
              <Route path="/materiais" element={<MateriaisPage />} />
              {/*
              <Route path="/equipamentos" element={<EquipamentosPage />} />
              <Route path="/profissionais" element={<ProfissionaisPage />} />
              <Route path="/relatorios" element={<RelatoriosPage />} />
              */}
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
