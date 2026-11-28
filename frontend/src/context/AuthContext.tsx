import { createContext, ReactNode, useEffect, useState } from "react";
import { ApiError } from "../api/client";
import { authService } from "../services/auth.service";
import { userService } from "../services/user.service";
import type { User } from "../types/auth";
type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  completeAuthentication: (user: User) => void;
  logout: () => Promise<void>;
  updateProfile: (name: string, email: string) => Promise<User>;
};
export const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    userService
      .me()
      .then(({ user }) => setUser(user))
      .catch((error: ApiError) => {
        if (error.status !== 401) console.warn("Session restore failed");
      })
      .finally(() => setLoading(false));
  }, []);
  const login = async (email: string, password: string) =>
    (await authService.login(email, password)).user;
  const register = async (name: string, email: string, password: string) =>
    (await authService.register(name, email, password)).user;
  const logout = async () => {
    await authService.logout();
    setUser(null);
  };
  const updateProfile = async (name: string, email: string) => {
    const result = await userService.update(name, email);
    setUser(result.user);
    return result.user;
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        completeAuthentication: setUser,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
