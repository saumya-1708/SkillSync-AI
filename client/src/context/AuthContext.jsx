import React, { createContext, useContext, useState, useEffect } from "react";
import apiClient from "../services/apiClient";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  // 🔥 Attach token to axios globally
  const setAuthHeader = (authToken) => {
    if (authToken) {
      apiClient.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${authToken}`;
    } else {
      delete apiClient.defaults.headers.common["Authorization"];
    }
  };

  // 🔥 On app load: validate token & fetch profile
  useEffect(() => {
    const initializeAuth = async () => {
      if (token) {
        try {
          setAuthHeader(token);
          const res = await apiClient.get("/auth/profile");
          setUser(res.data.user);
        } catch (err) {
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await apiClient.post("/auth/login", {
        email,
        password
      });

      const { token: newToken, user: userData } = response.data;

      setToken(newToken);
      setUser(userData);
      setAuthHeader(newToken);

      localStorage.setItem("token", newToken);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message || "Login failed"
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await apiClient.post("/auth/register", {
        name,
        email,
        password
      });

      const { token: newToken, user: userData } = response.data;

      setToken(newToken);
      setUser(userData);
      setAuthHeader(newToken);

      localStorage.setItem("token", newToken);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          "Registration failed"
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setAuthHeader(null);
    localStorage.removeItem("token");
  };

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!token
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};