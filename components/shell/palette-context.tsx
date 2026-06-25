"use client";

import * as React from "react";

const PaletteContext = React.createContext<{ open: () => void }>({
  open: () => {},
});

export function usePalette() {
  return React.useContext(PaletteContext);
}

export function PaletteProvider({
  open,
  children,
}: {
  open: () => void;
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => ({ open }), [open]);
  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>;
}
