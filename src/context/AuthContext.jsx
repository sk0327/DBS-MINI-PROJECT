import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('itinera_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login logic
    let loggedInUser = null;
    
    if (email === 'admin@itinera.in' && password === 'admin123') {
      loggedInUser = { id: 0, name: 'Admin', email, role: 'admin' };
    } else {
      // Mock standard user (or load existing registered from storage ideally)
      loggedInUser = { id: Date.now(), name: email.split('@')[0], email, role: 'user' };
    }

    setUser(loggedInUser);
    localStorage.setItem('itinera_user', JSON.stringify(loggedInUser));
    return loggedInUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('itinera_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
