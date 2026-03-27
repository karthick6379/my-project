import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const storedUserJson = localStorage.getItem('auth_user');
      if (storedUserJson) {
        const parsedUser = JSON.parse(storedUserJson);
        if (parsedUser && typeof parsedUser === 'object') {
          setUser(parsedUser);
        }
      }
    } catch (error) {
      // Ignored: storage may be unavailable
    }
  }, []);

  const login = (userData, remember) => {
    setUser(userData);
    try {
      if (remember) {
        localStorage.setItem('auth_user', JSON.stringify(userData));
      } else {
        localStorage.removeItem('auth_user');
      }
    } catch (error) {
      // Ignored: storage may be unavailable
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('auth_user');
    } catch (error) {
      // Ignored
    }
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
