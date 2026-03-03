"use client";

import { User } from "next-auth";
import { signOut, useSession } from "next-auth/react";
import { createContext, useContext, useEffect, useMemo } from "react";
import { ContentLoading } from "@/src/components";

interface AuthContextType {
  isLoadingSession: boolean;
  isAuthenticated: boolean;
  user: User | null;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function AuthContextProvider({
  children,
}: {
  children?: React.ReactNode;
}) {
  const { status, data } = useSession();
  const isLoadingSession = status === "loading";
  const isAuthenticated = status === "authenticated";

  const contextValue = useMemo<AuthContextType>(
    () => ({
      user: data?.user,
      isAuthenticated,
      isLoadingSession,
    }),
    [isAuthenticated, isLoadingSession, data],
  );

  useEffect(() => {
    if (isAuthenticated && data?.error === "RefreshTokenError") {
      signOut();
    }
  }, [status, data]);

  if (isLoadingSession) return <ContentLoading full />;
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within a AuthContext");
  }
  return context;
};
