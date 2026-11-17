"use client";

import { createContext, useContext } from "react";

const OverlayContext = createContext<{ close: () => void } | null>(null);

export const OverlayProvider = OverlayContext.Provider;

export function useOverlay() {
  const value = useContext(OverlayContext);
  if (!value) throw new Error("useOverlay must be used inside <ProjectOverlay>");
  return value;
}
