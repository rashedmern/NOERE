"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

interface IntroContextValue {
  introOpen: boolean;
  introCompleted: boolean;
  completeIntro: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  introOpen: false,
  introCompleted: true,
  completeIntro: () => {},
});

export function IntroProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/signin";

  const [introOpen, setIntroOpen] = useState(!isAuthPage);
  const [introCompleted, setIntroCompleted] = useState(isAuthPage);

  useEffect(() => {
    if (isAuthPage && !introCompleted) {
      setIntroOpen(false);
      setIntroCompleted(true);
    }
  }, [isAuthPage, introCompleted]);

  const completeIntro = useCallback(() => {
    setIntroOpen(false);
    setIntroCompleted(true);
  }, []);

  return (
    <IntroContext.Provider
      value={{ introOpen, introCompleted, completeIntro }}
    >
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro(): IntroContextValue {
  return useContext(IntroContext);
}
