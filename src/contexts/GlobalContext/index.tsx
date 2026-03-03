"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { AlertModal, AlertModalProps } from "@/src/components";

interface GlobalContextType {
  showAlertModal: (
    alert: Omit<AlertModalProps, "open" | "onCloseModal">,
  ) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [alertModal, setAlertModal] = useState<Omit<
    AlertModalProps,
    "onCloseModal"
  > | null>(null);

  const showAlertModal = (
    payload: Omit<AlertModalProps, "open" | "onCloseModal">,
  ) => {
    setAlertModal({
      successButtonText: "Confirmar",
      closeButtonText: "Cancelar",
      ...payload,
      open: true,
    });
  };

  const contextValue: GlobalContextType = {
    showAlertModal,
  };

  return (
    <GlobalContext.Provider value={contextValue}>
      {children}

      {alertModal?.open && (
        <AlertModal {...alertModal} onCloseModal={() => setAlertModal(null)} />
      )}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = (): GlobalContextType => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error(
      "useGlobalContext must be used within a GlobalContextProvider",
    );
  }
  return context;
};
