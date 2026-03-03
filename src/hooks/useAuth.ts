"use client";

import { useCallback, useState } from "react";
import { signIn, signOut } from "next-auth/react";
import { useAuthContext, useGlobalContext } from "../contexts";

export function useAuth() {
  const { isAuthenticated, isLoadingSession, user } = useAuthContext();

  const [loading, setLoading] = useState(false);
  const { showAlertModal } = useGlobalContext();

  const onSignIn = useCallback(async () => {
    try {
      setLoading(true);
      await signIn("azure-ad");
    } catch {
      setLoading(false);
    }
  }, []);

  const onSignOut = useCallback(() => {
    showAlertModal({
      title: "Tem certeza que deseja sair?",
      description:
        "Sua sessão será encerrada e você precisará fazer login novamente para acessar o sistema.",
      successButtonText: "Sair da Conta",
      onSuccess: async () => {
        try {
          setLoading(true);
          await signOut({ callbackUrl: "/sign-in" });
        } catch {
          setLoading(false);
        }
      },
    });
  }, [showAlertModal]);

  return {
    user,
    loading,
    isLoadingSession,
    isAuthenticated,
    onSignIn,
    onSignOut,
  };
}
