'use client';
import { createContext, useContext, useEffect, useState } from 'react';
const AuthContext = createContext({});
export function AuthProvider({ children }){
  const [user, setUser] = useState(null);
  useEffect(()=>{ const raw = localStorage.getItem('itam_user'); if(raw) setUser(JSON.parse(raw)); const theme = localStorage.getItem('itam_theme'); if(theme==='dark') document.documentElement.classList.add('dark'); },[]);
  function loginAs(role='Admin'){ const u = { name: role==='Admin'? 'Admin User':'Staff User', role }; localStorage.setItem('itam_user', JSON.stringify(u)); setUser(u); }
  function logout(){ localStorage.removeItem('itam_user'); setUser(null); }
  function toggleTheme(){ if(document.documentElement.classList.contains('dark')){ document.documentElement.classList.remove('dark'); localStorage.setItem('itam_theme','light'); } else { document.documentElement.classList.add('dark'); localStorage.setItem('itam_theme','dark'); } }
  return <AuthContext.Provider value={{ user, loginAs, logout, toggleTheme }}>{children}</AuthContext.Provider>;
}
export function useAuth(){ return useContext(AuthContext); }
