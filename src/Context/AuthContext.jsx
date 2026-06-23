"use client";

import { createContext, useContext, useEffect, useState } from "react";

import {
  login as loginService,
  checkDetails,
  registerUser,
  forgotPassword,
  verifyOtp,
  resetPassword,
} from "../features/auth/services/auth-service";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("access");

    const storedUser = localStorage.getItem("user");

    if (storedToken) {
      setToken(storedToken);
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const login = async (payload) => {
    const response = await loginService(payload);

    localStorage.setItem("access", response.access);

    localStorage.setItem("user", JSON.stringify(response.user));

    setToken(response.access);
    setUser(response.user);

    return response;
  };

  const validateDetails = async (payload) => {
    return await checkDetails(payload);
  };

  const signup = async (payload) => {
    return await registerUser(payload);
  };

  const sendOtp = async (payload) => {
    return await forgotPassword(payload);
  };

  const verifyOtpCode = async (payload) => {
    return await verifyOtp(payload);
  };

  const updatePassword = async (payload) => {
    return await resetPassword(payload);
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,

        login,
        logout,

        validateDetails,
        signup,
        sendOtp,
        verifyOtpCode,
        updatePassword,

        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
