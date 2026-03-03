import React, { createContext, useContext, useState, useMemo, ReactNode } from "react";

type BackHandler = (() => void) | null;

interface BackContextValue {
  handler: BackHandler;
  setHandler: (fn: BackHandler) => void;
}

const BackContext = createContext<BackContextValue | undefined>(undefined);

export function BackProvider({ children }: { children: ReactNode }) {
  const [handler, setHandler] = useState<BackHandler>(null);

  const value = useMemo(() => ({ handler, setHandler }), [handler, setHandler]);

  return <BackContext.Provider value={value}>{children}</BackContext.Provider>;
}

export function useBack() {
  const ctx = useContext(BackContext);
  if (!ctx) throw new Error("useBack must be used within a BackProvider");
  return ctx;
}
