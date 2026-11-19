import PushedButton from "@/components/PushedButton";
import { View } from "@/components/Themed";
import { StyleSheet, TextInput } from "react-native";

//Holds and sets user betting input

type BetInputProps = {
  bet: string;
  setBet: (value: string) => void;
};

export default function BetInput({ bet, setBet }: BetInputProps) {
  const handleBetChange = (value: string) => {
    setBet(value);
  };

  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: "#1E4D1C",
        gap: 10,
        justifyContent: "center",
      }}
    >
      <PushedButton
        title="-"
        afterColor="#003A40"
        borderColor="#E6B84A"
        style={{ width: "10%" }}
      />

      <TextInput
        style={[
          styles.brownBox,
          {
            width: "35%",
            padding: 7,
            textAlign: "center",
            color: "white",
          },
        ]}
        value={bet}
        onChangeText={setBet}
        keyboardType="numeric"
      />

      <PushedButton
        title="+"
        afterColor="#003A40"
        borderColor="#E6B84A"
        style={{ width: "10%" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  brownBox: {
    backgroundColor: "#3B2418",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6B84A",
  },
});
