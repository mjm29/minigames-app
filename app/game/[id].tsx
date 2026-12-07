import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import BettingGameScreen from "@/screens/BettingGameScreen";
import BlackjackScreen from "@/screens/BlackjackScreen";
import WordleScreen from "@/screens/WordleScreen";

export default function GameSwitchboard() {
  const { id } = useLocalSearchParams();

  const renderGameScreen = () => {
    switch (id) {
      case "wordle":
        return <WordleScreen />;
      case "betting":
        return <BettingGameScreen />;
      case "blackjack":
        return <BlackjackScreen />;
      default:
        return (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Game not found: {id}</Text>
          </View>
        );
    }
  };
  return <View style={styles.container}>{renderGameScreen()}</View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  errorContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  errorText: { color: "#FF5555", fontSize: 16, fontWeight: "bold" },
});
