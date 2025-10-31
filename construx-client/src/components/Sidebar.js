import { Home, Package, Hammer, Users, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: "Obras", path: "/" },
    { icon: Package, label: "Materiais", path: "/materiais" },
    { icon: Hammer, label: "Equipamentos", path: "/equipamentos" },
    { icon: Users, label: "Profissionais", path: "/profissionais" },
    { icon: FileText, label: "Relatórios", path: "/relatorios" },
  ];

  return (
    <aside className="w-56 bg-construx-white border-r border-construx-lightGray min-h-screen flex flex-col">
      <div className="flex items-center gap-2 p-4 border-b border-construx-lightGray">
        <div className="bg-construx-green text-construx-white font-bold px-2 py-1 rounded-md text-sm">
          CX
        </div>
        <h1 className="font-semibold text-lg text-construx-darkGray">CONSTRUX</h1>
      </div>

      <nav className="flex flex-col mt-2 text-construx-darkGray">
        {menuItems.map(({ icon: Icon, label, path }) => (
          <Link
            key={label}
            to={path}
            className="flex items-center gap-3 px-4 py-2 hover:bg-construx-green hover:text-white text-sm rounded-md mx-2 my-1 transition-colors"
          >
            <Icon size={18} /> {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;