import React, { createContext, useContext, useState } from 'react';
import { saveUser, loadUser, clearUser } from '../api/users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // loadUser() reads from localStorage — same as the old inline try/catch
  const [user, setUser] = useState(() => loadUser());

  function login(userData) {
    // saveUser() stores to localStorage and returns the normalised user object
    const u = saveUser(userData);
    setUser(u);
  }

  function logout() {
    clearUser();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
