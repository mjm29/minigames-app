import { WordleColors } from "@/constants/WordleTheme";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function CardScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>WORDLE</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push("/game/WordlePlay")}
          style={[styles.button, styles.playButton]}
        >
          <Text style={styles.buttonText}>PLAY</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={[styles.button, styles.backButton]}
        >
          <Text style={styles.buttonText}>BACK</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: WordleColors.background,
  },
  header: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: WordleColors.headerBorder,
  },
  headerTitle: {
    color: WordleColors.titleText,
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 3,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  button: {
    minWidth: 200,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  playButton: {
    backgroundColor: WordleColors.correct,
  },
  backButton: {
    backgroundColor: WordleColors.keyBackground,
  },
  buttonText: {
    color: WordleColors.keyText,
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});
