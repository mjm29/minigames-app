import { GameLayoutContext } from "@/context/GameLayoutContext";
import { useContext } from "react";
import { Text, TouchableOpacity } from "react-native";

export function GameIconSwitch() {
  const layout = useContext(GameLayoutContext);

  if (layout === undefined) {
    throw new Error(
      "GameLayoutSwitch must be used within a GameLayoutProvider",
    );
  }

  const { compact, toggle } = layout;

  return (
    <TouchableOpacity
      onPress={toggle}
      activeOpacity={0.8}
      accessibilityRole="switch"
      accessibilityState={{ checked: compact }}
      className="bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800"
    >
      <Text className="text-xs text-slate-300 font-semibold">
        {compact ? "Full Cards" : "Grid Icons"}
      </Text>
    </TouchableOpacity>
  );
}
