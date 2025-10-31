/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        construx: {
          green: "#16a34a", // Verde principal (similar ao do logo)
          darkGreen: "#0f5132", // Verde escuro para hover
          gray: "#f3f4f6", // Fundo geral (cinza suave)
          darkGray: "#4b5563", // Texto/cabeçalhos escuros
          lightGray: "#e5e7eb", // Bordas suaves
          white: "#ffffff",
          red: "#ef4444", // Botão de cancelar/excluir
        },
      },
    },
  },
  plugins: [],
}
