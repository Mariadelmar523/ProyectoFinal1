// src/context/AuthContext.js
import { createContext, useState, useEffect } from 'react';

// Crear el contexto de autenticación
const AuthContext = createContext();

// Crear el proveedor del contexto de autenticación
const AuthProvider = ({ children }) => {
  // Estado para manejar la información de autenticación
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    token: null,
    user: null,
  });

  // Verifica si ya hay un token en el localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedToken && storedUser) {
      setAuth({
        isAuthenticated: true,
        token: storedToken,
        user: storedUser,
      });
    }
  }, []);

  // Función para iniciar sesión
  const login = (token, user) => {
    localStorage.setItem('token', token);        // Guardar token en localStorage
    localStorage.setItem('user', JSON.stringify(user)); // Guardar usuario en localStorage
    setAuth({
      isAuthenticated: true,
      token,
      user,
    });
  };

  // Función para cerrar sesión
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth({
      isAuthenticated: false,
      token: null,
      user: null,
    });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Exportar el contexto y el proveedor
export { AuthContext, AuthProvider };
