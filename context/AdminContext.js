'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AdminContext = createContext(null);
const SESSION_KEY = 'kairusvault_admin';

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);

  // Restore session across client-side navigations (sessionStorage clears on tab close)
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved === 'true') setIsAdmin(true);
    } catch {}
  }, []);

  const loginAdmin = useCallback((pin) => {
    const correctPin = process.env.NEXT_PUBLIC_ADMIN_PIN || '1234';
    if (pin === correctPin) {
      setIsAdmin(true);
      try { sessionStorage.setItem(SESSION_KEY, 'true'); } catch {}
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdmin(false);
    try { sessionStorage.removeItem(SESSION_KEY); } catch {}
  }, []);

  return (
    <AdminContext.Provider value={{ isAdmin, loginAdmin, logoutAdmin }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
