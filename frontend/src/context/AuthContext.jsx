import { createContext, useContext, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    localStorage.getItem("token") || null
  );

  // LOGIN
  const login = async (credentials) => {
    try {
      const response = await API.post("/auth/login", credentials);

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setToken(token);
      setUser(user);

      return response.data;
    } catch (error) {
      console.error("Login API Error:", error.response?.data || error.message);
      throw error;
    }
  };

  // REGISTER
  const register = async (userData) => {
    try {
      const response = await API.post("/auth/register", userData);

      return response.data;
    } catch (error) {
      console.error(
        "Registration API Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);