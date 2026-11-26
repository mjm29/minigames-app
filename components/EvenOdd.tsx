import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Dice from '@/components/Dice';
import TapButton from '@/components/TapButton';
import { Felt } from '@/constants/BettingTheme';

type Choice = 'odd' | 'even';

const HISTORY_LENGTH = 10;

// Returns a random whole number from 1 to 6 (one die).
function rollDie(): number {
  return Math.floor(Math.random() * 6) + 1;
}

// Dice Odd/Even: pick odd or even, then two dice are rolled.
// If both dice added together match your pick, you win.
export default function EvenOdd() {
  // What each die shows (null = not rolled yet)
  const [die1, setDie1] = useState<number | null>(null);
  const [die2, setDie2] = useState<number | null>(null);
  // Last result (odd/even), whether the player won, and past results
  const [result, setResult] = useState<Choice | null>(null);
  const [won, setWon] = useState<boolean | null>(null);
  const [history, setHistory] = useState<Choice[]>([]);

  // Runs when the player taps ODD or EVEN
  const play = (choice: Choice) => {
    // Roll two dice and check if their sum is odd or even
    const first = rollDie();
    const second = rollDie();
    const parity: Choice = (first + second) % 2 === 0 ? 'even' : 'odd';

    // Show the dice and save the result
    setDie1(first);
    setDie2(second);
    setResult(parity);
    setWon(parity === choice);
    setHistory((prev) => [parity, ...prev].slice(0, HISTORY_LENGTH));
  };

  // Text shown next to the result badge
  let message = 'Pick Odd or Even to roll the dice.';
  if (won === true) message = 'You win!';
  if (won === false) message = 'You lose.';

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* The two dice */}
        <View style={styles.diceRow}>
          <Dice value={die1} />
          <Dice value={die2} />
        </View>

        {/* Result badge (ODD/EVEN) and win/lose message */}
        <View style={styles.resultRow}>
          <View style={[styles.resultBadge, result !== null && styles.resultBadgeActive]}>
            <Text style={[styles.resultText, result !== null && styles.resultTextActive]}>
              {result === null ? '?' : result.toUpperCase()}
            </Text>
          </View>
          <Text
            style={[
              styles.message,
              won === true && styles.messageWin,
              won === false && styles.messageLose,
            ]}>
            {message}
          </Text>
        </View>
      </View>

      {/* ODD and EVEN buttons */}
      <View style={styles.choiceRow}>
        {(['odd', 'even'] as const).map((choice) => (
          <TapButton
            key={choice}
            onPress={() => play(choice)}
            style={styles.choiceButton}
            pressedStyle={styles.choicePressed}>
            <Text style={styles.choiceText}>{choice.toUpperCase()}</Text>
          </TapButton>
        ))}
      </View>

      <Text style={styles.footnote}>Both dice together decide odd or even</Text>

      {/* Last 10 results (only shown after the first roll) */}
      {history.length > 0 && (
        <View style={styles.historyBlock}>
          <Text style={styles.sectionLabel}>LAST ROLLS</Text>
          <View style={styles.historyRow}>
            {history.map((parity, i) => (
              <View
                key={`${i}-${parity}`}
                style={[styles.historyChip, i === 0 && styles.historyLatest]}>
                <Text style={styles.historyText}>{parity.toUpperCase()}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
  card: {
    width: '100%',
    backgroundColor: Felt.card,
    borderColor: Felt.cardBorder,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  diceRow: {
    flexDirection: 'row',
    gap: 24,
    paddingVertical: 12,
    marginBottom: 16,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    alignSelf: 'stretch',
  },
  resultBadge: {
    minWidth: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: Felt.gold,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultBadgeActive: {
    backgroundColor: Felt.gold,
  },
  resultText: {
    color: Felt.white,
    fontSize: 22,
    fontWeight: 'bold',
  },
  resultTextActive: {
    color: Felt.ink,
    letterSpacing: 2,
  },
  message: {
    flex: 1,
    color: Felt.mint,
    fontSize: 15,
  },
  messageWin: {
    color: Felt.gold,
    fontWeight: 'bold',
  },
  messageLose: {
    color: Felt.white,
  },
  historyBlock: {
    alignSelf: 'stretch',
    marginTop: 4,
  },
  sectionLabel: {
    color: Felt.muted,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  historyRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  historyChip: {
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 14,
    backgroundColor: Felt.card,
    borderWidth: 1,
    borderColor: Felt.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyLatest: {
    borderWidth: 2,
    borderColor: Felt.gold,
  },
  historyText: {
    color: Felt.white,
    fontSize: 11,
    fontWeight: 'bold',
  },
  choiceRow: {
    flexDirection: 'row',
    gap: 14,
    width: '100%',
  },
  choiceButton: {
    flex: 1,
    backgroundColor: Felt.gold,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Felt.gold,
  },
  choicePressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  choiceText: {
    color: Felt.ink,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  footnote: {
    color: Felt.muted,
    fontSize: 12,
    marginTop: 10,
    textAlign: 'center',
    marginBottom: 20,
  },
});
