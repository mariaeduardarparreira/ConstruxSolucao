import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-construx-gray">
      <Sidebar />
      <div className="flex-1 p-6">
        <Header />
        <div className="max-w-5xl mx-auto space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}