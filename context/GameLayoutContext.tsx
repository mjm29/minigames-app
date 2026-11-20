import { createContext } from "react";

export type GameLayout = {
  compact: boolean;
  toggle: () => void;
};

export const GameLayoutContext = createContext<GameLayout>({
  compact: false,
  toggle: () => {},
});
