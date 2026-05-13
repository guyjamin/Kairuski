'use client';

import { Plus } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';

export default function FAB({ onClick }) {
  const { isAdmin } = useAdmin();
  if (!isAdmin) return null;

  return (
    <button
      id="fab-btn"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/30 hover:shadow-xl hover:shadow-emerald-600/40 transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
    >
      <Plus className="w-6 h-6" />
    </button>
  );
}
