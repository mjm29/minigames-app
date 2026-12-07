import { StyleSheet, Text, View } from 'react-native';

import TapButton from '@/components/TapButton';
import { formatMoney, formatProfit, STARTING_BALANCE } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';

type CashOutProps = {
  amount: number; // the balance the player cashed out with
  bestBalance: number;
  onPlayAgain: () => void;
};

// Shown in place of the game after the player cashes out.
// Their money is already reset to the starting amount; Play Again just goes back to the game.
export default function CashOut({ amount, bestBalance, onPlayAgain }: CashOutProps) {
  const profit = amount - STARTING_BALANCE;
  const newBest = amount >= bestBalance && amount > STARTING_BALANCE;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>You cashed out!</Text>
      <Text style={styles.label}>Your earnings</Text>
      <Text style={styles.amount}>{formatMoney(amount)}</Text>
      <Text style={[styles.profit, profit > 0 && styles.up, profit < 0 && styles.down]}>
        {formatProfit(profit)} this round
      </Text>
      {newBest && <Text style={styles.best}>🏆 New best balance!</Text>}

      <TapButton onPress={onPlayAgain} style={styles.button} pressedStyle={styles.pressed}>
        <Text style={styles.buttonText}>Play again with {formatMoney(STARTING_BALANCE)}</Text>
      </TapButton>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: Felt.card,
    borderColor: Felt.gold,
    borderWidth: 2,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: Felt.white,
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  label: {
    color: Felt.mint,
    fontSize: 14,
  },
  amount: {
    color: Felt.gold,
    fontSize: 44,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  profit: {
    color: Felt.white,
    fontSize: 15,
    fontWeight: '600',
  },
  up: {
    color: Felt.gold,
  },
  down: {
    color: '#FFAB91',
  },
  best: {
    color: Felt.gold,
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
  },
  button: {
    backgroundColor: Felt.gold,
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 14,
    marginTop: 20,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: Felt.ink,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
