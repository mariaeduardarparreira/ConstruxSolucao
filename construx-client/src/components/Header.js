const Header = () => {
  return (
    <header className="flex items-center justify-between bg-construx-white border-b border-construx-lightGray px-6 py-3 shadow-sm">
      <h2 className="text-xl font-semibold text-construx-darkGray">Obras</h2>
      <div className="flex items-center gap-4">
        <span className="text-sm text-construx-darkGray">Maria Eduarda</span>
        <button className="bg-construx-green text-construx-white text-sm font-medium px-3 py-1 rounded-md hover:bg-construx-darkGreen">
          Sair
        </button>
      </div>
    </header>
  );
};

export default Header;
