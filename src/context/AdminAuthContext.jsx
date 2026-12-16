import React, { createContext, useContext, useEffect, useState } from 'react';
import { adminLogin, adminLogout, getAdminSession } from '../lib/cms';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(() => getAdminSession());

  // Sign out automatically when the 12-hour session runs out.
  useEffect(() => {
    if (!session) return undefined;
    const t = setTimeout(() => setSession(null), Math.max(0, session.expiresAt - Date.now()));
    return () => clearTimeout(t);
  }, [session]);

  const login = async (password) => {
    const s = await adminLogin(password);
    setSession(s);
    return s;
  };

  const logout = async () => {
    adminLogout();
    setSession(null);
  };

  // Called when the Worker rejects a token (expired / password changed).
  const handleAuthError = (err) => {
    if (err?.status === 401) {
      adminLogout();
      setSession(null);
      return true;
    }
    return false;
  };

  const user = session ? { role: 'admin' } : null;

  return (
    <AdminAuthContext.Provider value={{ user, login, logout, handleAuthError, loading: false }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export const useAdminAuth = () => useContext(AdminAuthContext);
