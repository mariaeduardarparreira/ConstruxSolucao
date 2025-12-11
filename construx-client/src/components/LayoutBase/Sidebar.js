import { Home, Package, Hammer, Users, FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import cxLogo from "../LayoutBase/assets/cx-logo.png";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: "Obras", path: "/" },
    { icon: Package, label: "Materiais", path: "/materiais" },
    { icon: Hammer, label: "Equipamentos", path: "/equipamentos" },
    { icon: Users, label: "Pessoas", path: "/profissionais" },
    { icon: FileText, label: "Relatórios", path: "/relatorios" },
  ];

  return (
    <aside className="w-56 bg-construx-white border-r border-construx-lightGray min-h-screen flex flex-col">

      {/* HEADER DO MENU — Logo + Título */}
      <div className="flex items-center gap-2 p-4 border-b border-construx-lightGray h-14">
        <img
          src={cxLogo}
          alt="CX Logo"
          className="w-8 h-8 object-contain"
        />
        <h1 className="font-semibold text-lg text-construx-darkGray tracking-tight">
          CONSTRUX
        </h1>
      </div>

      {/* MENU */}
      <nav className="flex flex-col mt-2 text-construx-darkGray">
        {menuItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;

          return (
            <Link
              key={label}
              to={path}
              className={`flex items-center gap-3 px-4 py-2 rounded-md mx-2 my-1 transition-colors text-sm
              ${
                isActive
                  ? "bg-construx-green text-white font-medium shadow-sm"
                  : "hover:bg-construx-green hover:text-white"
              }`}
            >
              <Icon size={18} /> {label}
            </Link>
          );
        })}
      </nav>

    </aside>
  );
};

export default Sidebar;
