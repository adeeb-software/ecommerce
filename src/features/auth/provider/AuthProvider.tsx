import { useState } from "react";
import { AuthContext } from "../context/AuthContext";
import type { User } from "../types";
import { login as loginApi } from "../api/auth";

interface Props {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  const isAuthenticated = !!token;

  // 🔐 Login
  const login = async (email: string, password: string) => {
    const response = await loginApi({ email, password });

    localStorage.setItem("token", response.token);
    setToken(response.token);
    setUser(response.user);
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };
  console.log(token);
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
