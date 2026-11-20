import { Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";

import { GameLayoutProvider } from "@/components/home/GameLayoutProvider";
import { useClientOnlyValue } from "@/components/useClientOnlyValue";
import { useColorScheme } from "@/components/useColorScheme";
import Colors from "@/constants/Colors";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <GameLayoutProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme].tint,
          // Disable the static render of the header on web
          // to prevent a hydration error in React Navigation v6.
          headerShown: useClientOnlyValue(false, true),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: "chevron.left.forwardslash.chevron.right",
                  android: "code",
                  web: "code",
                }}
                tintColor={color}
                size={28}
              />
            ),
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => (
              <SymbolView
                name={{
                  ios: "chevron.left.forwardslash.chevron.right",
                  android: "code",
                  web: "code",
                }}
                tintColor={color}
                size={28}
              />
            ),
          }}
        />
      </Tabs>
    </GameLayoutProvider>
  );
}
