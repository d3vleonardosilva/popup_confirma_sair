"use client";

import { LogOut } from "lucide-react"; // ícone de portinha

interface ExitModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ExitModal({
  isOpen,
  onCancel,
  onConfirm,
}: ExitModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
        <h2 className="text-lg font-semibold mb-4">
          <h2 className="text-lg font-semibold mb-4 text-center flex flex-col items-center">
            <LogOut className="w-8 h-8 text-blue-500 mb-2" /> {/* ícone */}
            ¿Estás seguro de
            <br />
            que quieres
            <br />
            <strong>salir de la aplicación?</strong>
          </h2>
        </h2>
        <div className="flex justify-around">
          <button
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={onConfirm}
          >
            Cerrar sesión.
          </button>
        </div>
      </div>
    </div>
  );
}
