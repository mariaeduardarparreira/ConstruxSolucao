import { User } from "lucide-react";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-construx-white border-b border-construx-lightGray px-6 py-3 shadow-sm">

      {/* Esquerda – Ícone dentro de círculo + saudação */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-construx-green flex items-center justify-center">
          <User size={18} className="text-white" />
        </div>

        <span className="text-sm font-medium text-construx-darkGray">
          Olá, <span className="font-semibold">Maria Eduarda!</span>
        </span>
      </div>

      {/* Botão Sair */}
      <button className="bg-construx-green text-construx-white text-sm font-medium px-3 py-1 rounded-md hover:bg-construx-darkGreen">
        Sair
      </button>

    </header>
  );
};

export default Header;
