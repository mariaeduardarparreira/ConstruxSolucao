import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-cx-gray">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        
        {/* MARGEM SUPERIOR ADICIONADA PARA ALINHAR COM A SIDEBAR */}
        <main className="flex-1 px-6 pb-6 overflow-y-auto mt-3">
          <div className="max-w-6xl mx-auto space-y-6">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}
