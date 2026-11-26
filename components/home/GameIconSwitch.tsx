import { GameLayoutContext } from "@/context/GameLayoutContext";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useContext } from "react";
import { Pressable, View } from "react-native";

export function GameIconSwitch() {
  const layout = useContext(GameLayoutContext);

  if (layout === undefined) {
    throw new Error(
      "GameLayoutSwitch must be used within a GameLayoutProvider",
    );
  }

  const { compact, toggle } = layout;

  return (
    <Pressable
      onPress={toggle}
      className="flex-row items-center dark:bg-slate-900 bg-slate-400 p-1 rounded-full border border-slate-300 dark:border-slate-800 gap-1 overflow-hidden"
    >
      <View
        className={`px-2.5 py-1 rounded-full overflow-hidden ${
          compact ? "bg-slate-700" : "bg-transparent"
        }`}
      >
        <Ionicons
          name={compact ? "apps" : "apps-outline"}
          size={16}
          color={compact ? "#f8fafc" : "#64748b"}
        />
      </View>

      <View
        className={`px-2.5 py-1 rounded-full overflow-hidden ${
          !compact ? "bg-slate-700" : "bg-transparent"
        }`}
      >
        <Ionicons
          name={!compact ? "albums" : "albums-outline"}
          size={16}
          color={!compact ? "#f8fafc" : "#64748b"}
        />
      </View>
    </Pressable>
  );
}
