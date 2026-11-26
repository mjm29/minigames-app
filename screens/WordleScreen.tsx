import { router } from "expo-router";
import { Background } from "expo-router/build/react-navigation/index.js";
import { Button, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Slate } from "@/constants/WordleTheme";
export default function CardScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View className="flex items-center m-2 p-2">
        <Button
          onPress={() => router.push("/game/WordlePlay")}
          title="Play"
          color="beige"
        />
        <Button onPress={() => router.back()} title="back" color={"beige"} />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea:{
    flex: 1,
    backgroundColor: Slate.background,
  },

  }

)