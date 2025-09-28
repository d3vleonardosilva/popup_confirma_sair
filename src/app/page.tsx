"use client";

import { useState } from "react";
import ExitModal from "@components/ExitModal"; // usando alias do tsconfig.json

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);
  const handleConfirm = () => {
    setIsModalOpen(false);
    Exemplo: window.location.href = "https://www.google.com";
    //Este codigo a baixo é para se tiver que retornar para tela de login num ambiente real
    //setIsModalOpen(false);
    // limpar sessão/localStorage
    //localStorage.removeItem("token");
    // redirecionar para login
    //window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Página de inicio.</h1>
      <p className="text-gray-700 mb-8">
        Haga clic en el botón de abajo para finalizar su sesión.
      </p>

      <button
        onClick={handleOpenModal}
        className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Cerrar sesión
      </button>

      <ExitModal
        isOpen={isModalOpen}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
