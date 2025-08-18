// Auth context: Kullanıcı oturumunu ve token bilgisini globalde tutar
import React, { createContext, useContext, useState, useEffect } from 'react';

// Context nesnesi
const AuthContext = createContext();

// Sağlayıcı (provider) bileşeni
export function AuthProvider({ children }) {
  // Kullanıcı ve token state'i
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Sayfa yüklendiğinde localStorage'dan auth bilgisini yükle
  useEffect(() => {
    const saved = localStorage.getItem('auth');
    if (saved) {
      const { user, token } = JSON.parse(saved);
      setUser(user);
      setToken(token);
    }
  }, []);

  // Login işlemi: kullanıcı ve token'ı state ve localStorage'a kaydet
  const login = ({ token, user_id, role }) => {
    setUser({ id: user_id, role });
    setToken(token);
    localStorage.setItem('auth', JSON.stringify({ user: { id: user_id, role }, token }));
  };

  // Logout işlemi: state ve localStorage'ı temizle
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Auth context'i kullanmak için hook
export function useAuth() {
  return useContext(AuthContext);
}
