import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    console.log("Login with:", email, password);
    setUser({ email });
  };

  const register = (email, password) => {
    console.log("Register with:", email, password);
    setUser({ email });
  };

  const logout = () => {
    console.log("Logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
