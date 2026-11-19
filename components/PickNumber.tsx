import { Text, View } from "@/components/Themed";
import { useState } from "react";
import { StyleSheet } from "react-native";

import BetInput from "@/components/BetInput";
import PushedButton from "@/components/PushedButton";

//component that deals with betting individual numbers for more winnings

type NumberProps = {
  value: number;
  isActive: boolean;
  onSelect: (value: number) => void;
};

type BetProps = {
  bet: string;
  setBet: (value: string) => void;
};

export default function PickNumber({ bet, setBet }: BetProps) {
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);

  //loops and makes 6 number boxes, calling Number function to make each one
  const numbersArray = [];
  for (let i = 1; i <= 6; i++) {
    numbersArray.push(
      <Number
        key={i}
        value={i}
        isActive={selectedNumber === i}
        onSelect={setSelectedNumber}
      />,
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.lightBox, { gap: 10, padding: 20 }]}>
        <Text style={styles.text}>Pick a number:</Text>
        <Text style={styles.text}>Choose a number from 1 to 6</Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 10,
            justifyContent: "center",
            backgroundColor: "#1E4D1C",
          }}
        >
          {numbersArray}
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
    </View>
  );
}

//function that makes a pushed button
const Number = ({ value, isActive, onSelect }: NumberProps) => {
  return (
    <PushedButton
      title={String(value)}
      isActive={isActive}
      afterColor="#6B1F2A"
      activeColor="#6B1F2A"
      onPress={() => onSelect(value)}
      style={{ width: "30%" }}
    />
  );
};
//activeColor="#6B1F2A"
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
  text: {
    color: "white",
  },
  lightBox: {
    backgroundColor: "#1E4D1C",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6B84A",
    width: "90%",
  },
});
