import { GameLayoutContext } from "@/context/GameLayoutContext";
import { ReactNode, useState } from "react";

export function GameLayoutProvider({ children }: { children: ReactNode }) {
  const [compact, setCompact] = useState(false);

  const toggle = () => {
    setCompact((prev) => !prev);
  };

  return (
    <GameLayoutContext.Provider value={{ compact, toggle }}>
      {children}
    </GameLayoutContext.Provider>
  );
}
