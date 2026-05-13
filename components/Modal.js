'use client';

import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';

export default function Modal() {
  const { modal, closeModal } = useApp();
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [closeModal]);

  // Lock body scroll when modal open
  useEffect(() => {
    if (modal.open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [modal.open]);

  if (!modal.open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm anim-fade"
        onClick={closeModal}
      />
      {/* Sheet */}
      <div
        ref={wrapperRef}
        className="relative z-10 w-full max-w-[520px] mx-auto anim-slide-up"
      >
        <div className="bg-white rounded-t-3xl md:rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
          {modal.content}
        </div>
      </div>
    </div>
  );
}
