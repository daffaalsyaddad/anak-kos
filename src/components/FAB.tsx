'use client';

import { Plus } from "lucide-react";

interface FABProps {
  onClick: () => void;
}

export function FAB({ onClick }: FABProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 sm:bottom-10 sm:right-10 z-40 p-4 rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 hover:bg-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/40 hover:scale-110 active:scale-95 transition-all duration-300 group focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
      aria-label="Tulis Transaksi"
    >
      <Plus className="w-7 h-7 group-hover:rotate-90 transition-transform duration-300" />
    </button>
  );
}
