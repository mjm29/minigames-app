import { Text, View } from "@/components/Themed";
import { StyleSheet } from "react-native";

type BalanceProps = {
  balance: string;
  setBalance: (value: string) => void;
  winnings?: string;
  losings?: string;
};

//calculates and holds changing betting balance
export default function Balance({
  balance,
  setBalance,
  winnings,
  losings,
}: BalanceProps) {
  const handleBalance = (
    balance: string,
    winnings: string,
    losings: string,
  ) => {
    let total = Number(balance);
    if (winnings) {
      total = total + Number(winnings);
    } else if (losings) {
      total = total - Number(losings);
    }
    setBalance(String(total));
  };

  return (
    <View style={[styles.brownBox, { width: "70%", marginBottom: 25 }]}>
      <Text style={styles.text}>Your balance</Text>
      <Text style={styles.text}>{balance}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "white",
  },
  brownBox: {
    backgroundColor: "#3B2418",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6B84A",
  },
});
