import { useEffect, useState } from "react";

// Cada valor é independente, para que sair da conta não apague o progresso.
export default function useSavedState(key, initialValue, isValid) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(`nosso-cantinho:v1:${key}`);
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (isValid(parsed)) return parsed;
      }
    } catch {
      // O site continua funcionando se o armazenamento estiver indisponível.
    }
    return typeof initialValue === "function" ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(`nosso-cantinho:v1:${key}`, JSON.stringify(value));
    } catch {
      // Navegadores podem bloquear o armazenamento local.
    }
  }, [key, value]);

  return [value, setValue];
}
