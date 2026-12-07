import { StyleSheet, Text, TextInput, View } from 'react-native';

import TapButton from '@/components/TapButton';
import { formatMoney, QUICK_BETS, STARTING_BALANCE } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';

type BetPanelProps = {
  balance: number;
  bestBalance: number; // 🏆 most money they've ever had
  canCashOut: boolean;
  onCashOut: () => void;
  betText: string; // what's typed in the bet box
  onChangeBet: (text: string) => void;
  problem?: string; // e.g. "Not enough money", shown in red-ish text
  onRefill: () => void;
};

// Keep only digits, drop leading zeros, and cap the length so the number stays sensible
export function cleanBetText(text: string): string {
  return text.replace(/\D/g, '').replace(/^0+/, '').slice(0, 7);
}

// Shows the player's money and lets them type or tap how much to bet.
export default function BetPanel({
  balance,
  bestBalance,
  canCashOut,
  onCashOut,
  betText,
  onChangeBet,
  problem,
  onRefill,
}: BetPanelProps) {
  const broke = balance < 1;

  return (
    <View style={styles.card}>
      {/* Balance, best balance and Cash Out */}
      <View style={styles.balanceRow}>
        <View>
          <Text style={styles.sectionLabel}>BALANCE</Text>
          <Text style={styles.balance}>{formatMoney(balance)}</Text>
          <Text style={styles.best}>🏆 Best {formatMoney(bestBalance)}</Text>
        </View>
        <TapButton
          onPress={onCashOut}
          disabled={!canCashOut}
          accessibilityRole="button"
          accessibilityState={{ disabled: !canCashOut }}
          style={[styles.cashOutButton, !canCashOut && styles.chipOff]}
          pressedStyle={styles.pressed}>
          <Text style={styles.cashOutText}>Cash Out</Text>
        </TapButton>
      </View>

      {broke ? (
        // Out of money: offer a refill instead of the bet controls
        <View style={styles.brokeBox}>
          <Text style={styles.brokeText}>You&apos;re out of money!</Text>
          <TapButton onPress={onRefill} style={styles.refillButton} pressedStyle={styles.pressed}>
            <Text style={styles.refillText}>Refill {formatMoney(STARTING_BALANCE)}</Text>
          </TapButton>
        </View>
      ) : (
        <>
          {/* Type any amount */}
          <View style={styles.inputRow}>
            <Text style={styles.dollar}>$</Text>
            <TextInput
              value={betText}
              onChangeText={(text) => onChangeBet(cleanBetText(text))}
              keyboardType="number-pad"
              placeholder="Your bet"
              placeholderTextColor={Felt.muted}
              accessibilityLabel="Bet amount"
              maxLength={7}
              style={styles.input}
            />
          </View>

          {/* Quick amounts */}
          <View style={styles.chipRow}>
            {QUICK_BETS.map((amount) => (
              <TapButton
                key={amount}
                onPress={() => onChangeBet(String(amount))}
                disabled={amount > balance}
                style={[
                  styles.chip,
                  betText === String(amount) && styles.chipSelected,
                  amount > balance && styles.chipOff,
                ]}
                pressedStyle={styles.pressed}>
                <Text style={[styles.chipText, betText === String(amount) && styles.chipTextSelected]}>
                  {formatMoney(amount)}
                </Text>
              </TapButton>
            ))}
            <TapButton
              onPress={() => onChangeBet(String(balance))}
              style={[styles.chip, betText === String(balance) && styles.chipSelected]}
              pressedStyle={styles.pressed}>
              <Text style={[styles.chipText, betText === String(balance) && styles.chipTextSelected]}>
                ALL IN
              </Text>
            </TapButton>
          </View>

          {problem ? <Text style={styles.problem}>{problem}</Text> : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: Felt.card,
    borderColor: Felt.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionLabel: {
    color: Felt.muted,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  balance: {
    color: Felt.gold,
    fontSize: 26,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  best: {
    color: Felt.mint,
    fontSize: 12,
    marginTop: 2,
  },
  cashOutButton: {
    backgroundColor: '#7BCB8A',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  cashOutText: {
    color: Felt.ink,
    fontSize: 14,
    fontWeight: 'bold',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Felt.cardBorder,
  },
  dollar: {
    color: Felt.gold,
    fontSize: 22,
    fontWeight: 'bold',
    marginRight: 6,
  },
  input: {
    flex: 1,
    color: Felt.white,
    fontSize: 22,
    fontWeight: 'bold',
    paddingVertical: 12,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: Felt.gold,
  },
  chipSelected: {
    backgroundColor: Felt.gold,
  },
  chipOff: {
    opacity: 0.35,
  },
  chipText: {
    color: Felt.gold,
    fontSize: 13,
    fontWeight: 'bold',
  },
  chipTextSelected: {
    color: Felt.ink,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  problem: {
    color: '#FFAB91',
    fontSize: 13,
    marginTop: 10,
  },
  brokeBox: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  brokeText: {
    color: Felt.mint,
    fontSize: 15,
  },
  refillButton: {
    backgroundColor: Felt.gold,
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  refillText: {
    color: Felt.ink,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
