import { useEffect } from "react";

export function useBeforeUnload(enabled: boolean) {
  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      // Cancela o evento para mostrar o prompt
      event.preventDefault();
      // Chrome requer que a string seja definida
      event.returnValue = "Your changes may not be saved.";
      // For legacy browsers (might display the string)
      return "Your changes may not be saved.";
    };

    if (enabled) {
      window.addEventListener("beforeunload", handler);
    }

    // Limpa o listener quando o componente é desmontado
    // ou quando o 'enabled' muda
    return () => {
      window.removeEventListener("beforeunload", handler);
    };
  }, [enabled]);
}
