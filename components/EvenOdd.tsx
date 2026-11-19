import BetInput from "@/components/BetInput";
import PushedButton from "@/components/PushedButton";
import { Text, View } from "@/components/Themed";
import { useState } from "react";
import { StyleSheet } from "react-native";

//component that deals with even and off bettings

type BetProps = {
  bet: string;
  setBet: (value: string) => void;
};

export default function EvenOdd({ bet, setBet }: BetProps) {
  const [choice, setChoice] = useState<"Even" | "Odd" | null>(null);

  return (
    <View style={styles.container}>
      <View style={[styles.lightBox, { gap: 10, padding: 20 }]}>
        <Text style={styles.text}>Choose:</Text>

        <View
          style={{ flexDirection: "row", backgroundColor: "#1E4D1C", gap: 10 }}
        >
          <PushedButton
            title="Even"
            afterColor="#6B1F2A"
            activeColor="#6B1F2A"
            isActive={choice === "Even"}
            onPress={() => setChoice("Even")}
            style={{ flex: 1 }}
          />

          <PushedButton
            title="Odd"
            afterColor="#6B1F2A"
            activeColor="#6B1F2A"
            isActive={choice === "Odd"}
            onPress={() => setChoice("Odd")}
            style={{ flex: 1 }}
          />
        </View>

        <BetInput bet={bet} setBet={setBet} />

        <PushedButton
          title="Roll & Bet"
          beforeColor="#D9A936"
          afterColor="#b88a18"
          borderColor="#FFF1B8"
          style={{
            width: 250,
          }}
        />
      </View>

      <View style={{ marginTop: 50 }}>
        <Text>Dice or number will be displayed here</Text>
      </View>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
    </View>
  );
}

//leader board is toggle on and off
//even odd x2 lose x1
//pick a number 5x payout lose x1
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    backgroundColor: "#153A14",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  text: {
    color: "white",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
  lightBox: {
    backgroundColor: "#1E4D1C",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6B84A",
    width: "90%",
  },
  darkBox: {
    backgroundColor: "#002D25",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6B84A",
  },
  brownBox: {
    backgroundColor: "#3B2418",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6B84A",
  },
});
