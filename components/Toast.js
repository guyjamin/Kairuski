'use client';

import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const colors = {
  success: 'bg-emerald-600',
  error: 'bg-red-500',
  info: 'bg-gray-800',
};

function ToastItem({ toast }) {
  const Icon = icons[toast.type] || icons.info;
  return (
    <div
      className={`${colors[toast.type] || colors.info} text-white px-5 py-3 rounded-2xl shadow-2xl text-sm font-medium pointer-events-auto flex items-center gap-2 anim-fade-up`}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      <span>{toast.message}</span>
    </div>
  );
}

export default function Toast() {
  const { toasts } = useApp();

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  );
}
