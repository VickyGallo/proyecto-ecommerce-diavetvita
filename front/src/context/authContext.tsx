"use client";

import { LoginResponse } from "@/services/utils/types";
import { createContext, JSX, useContext, useEffect, useState } from "react";

type AuthContextType = {
  isAuth: boolean | null;
  user: IUser | null;
  token: string | null;

  //Actions to manage autentificaciones
  saveUserData: (data: any) => void;
  resetUserData: () => void;
};

const AUTH_KEY = "authData";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element => {
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);

  // Actions
  const saveUserData = (data: LoginResponse) => {
    setUser(data.user);
    setToken(data.token);
    setIsAuth(true);

    localStorage.setItem(AUTH_KEY, JSON.stringify(data));
  };

  const resetUserData = () => {
    setUser(null);
    setToken(null);
    setIsAuth(false);

    localStorage.removeItem(AUTH_KEY);
  };
  useEffect(() => {
    const storage = JSON.parse(localStorage.getItem(AUTH_KEY) || "{}");

    console.log("storage", storage);

    if (storage === undefined || !Object.keys(storage)?.length) {
      setIsAuth(false);
      setToken("");
      return;
    }
    const storageType = storage as any;

    setUser(storage?.user);
    setToken(storage?.token);
    setIsAuth(storageType?.login);
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuth, user, token, saveUserData, resetUserData }}
    >
      {children}
    </AuthContext.Provider>
  );
};

//custom hook
export const useAuthContext = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuthContext debe usarse dentro de un AuthContextProvider"
    );
  }

  return context;
};
