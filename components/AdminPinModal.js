'use client';

import { useState, useRef, useEffect } from 'react';
import { Shield, X, Lock, Unlock } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import { useApp } from '@/context/AppContext';

export default function AdminPinModal() {
  const { loginAdmin } = useAdmin();
  const { closeModal, showToast } = useApp();
  const [pin, setPin] = useState(['', '', '', '']);
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);
  const inputs = useRef([]);

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  function handleChange(i, val) {
    if (!/^\d?$/.test(val)) return;
    const next = [...pin];
    next[i] = val;
    setPin(next);
    setError(false);
    if (val && i < 3) inputs.current[i + 1]?.focus();
    // Auto-submit when all 4 digits entered
    if (val && i === 3) {
      const fullPin = [...next.slice(0, 3), val].join('');
      submit(fullPin);
    }
  }

  function handleKeyDown(i, e) {
    if (e.key === 'Backspace' && !pin[i] && i > 0) {
      inputs.current[i - 1]?.focus();
    }
  }

  function submit(fullPin) {
    const code = fullPin || pin.join('');
    if (loginAdmin(code)) {
      showToast('Admin mode activated 🔓', 'success');
      closeModal();
    } else {
      setError(true);
      setShaking(true);
      setPin(['', '', '', '']);
      setTimeout(() => { setShaking(false); inputs.current[0]?.focus(); }, 600);
    }
  }

  return (
    <div className="p-6 text-center">
      <div className={`transition-transform ${shaking ? 'animate-shake' : ''}`}>
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Admin Access</h2>
        <p className="text-sm text-gray-400 mb-6">Enter your 4-digit PIN to manage projects</p>

        {/* PIN Dots */}
        <div className="flex justify-center gap-3 mb-2">
          {pin.map((v, i) => (
            <input
              key={i}
              ref={el => inputs.current[i] = el}
              type="password"
              inputMode="numeric"
              maxLength={1}
              value={v}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              className={`w-14 h-14 text-center text-2xl font-bold rounded-2xl border-2 bg-gray-50 transition-all outline-none
                ${error ? 'border-red-400 bg-red-50 text-red-600' : v ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-200 text-gray-900'}
                focus:border-emerald-500 focus:bg-emerald-50`}
            />
          ))}
        </div>

        {error && (
          <p className="text-xs text-red-500 mb-4 anim-fade">Incorrect PIN. Try again.</p>
        )}

        <button
          onClick={() => submit()}
          className="w-full mt-4 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-semibold shadow-lg shadow-emerald-600/30 transition-all hover:shadow-xl active:scale-[0.98]"
        >
          Unlock
        </button>
        <button onClick={closeModal} className="w-full mt-3 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium text-sm transition-colors">
          Cancel
        </button>
      </div>
    </div>
  );
}
