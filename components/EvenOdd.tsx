import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Dice from '@/components/Dice';
import RollButton from '@/components/RollButton';
import TapButton from '@/components/TapButton';
import { formatMoney, PAYOUT } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';
import { useRollAnimation } from '@/hooks/useRollAnimation';

type Choice = 'odd' | 'even';

const HISTORY_LENGTH = 10;

// Returns a random whole number from 1 to 6 (one die).
function rollDie(): number {
  return Math.floor(Math.random() * 6) + 1;
}

type EvenOddProps = {
  bet: number; // how much the player is betting this round
  canBet: boolean; // false if the bet is empty or more than the balance
  betProblem?: string; // why they can't bet (shown under the Roll button)
  onResult: (won: boolean, bet: number) => void; // called once the dice stop
};

// Dice Odd/Even: pick odd or even, then press ROLL to roll two dice.
// If both dice added together match your pick, you win your bet (pays 1:1).
export default function EvenOdd({ bet, canBet, betProblem, onResult }: EvenOddProps) {
  // The player's pick (null = not picked yet)
  const [choice, setChoice] = useState<Choice | null>(null);
  // What each die shows (null = not rolled yet)
  const [die1, setDie1] = useState<number | null>(null);
  const [die2, setDie2] = useState<number | null>(null);
  // Last result (odd/even), whether the player won, how much, and past results
  const [result, setResult] = useState<Choice | null>(null);
  const [won, setWon] = useState<boolean | null>(null);
  const [lastBet, setLastBet] = useState(0);
  const [history, setHistory] = useState<Choice[]>([]);
  const { rolling, roll } = useRollAnimation();

  // Runs when the player presses ROLL
  const play = () => {
    if (!choice || !canBet || rolling) return;
    // Remember the pick and bet now, so changing them mid-roll doesn't matter
    const pick = choice;
    const stake = bet;
    setResult(null);
    setWon(null);

    roll(
      // While rolling: flash random faces
      () => {
        setDie1(rollDie());
        setDie2(rollDie());
      },
      // When it stops: the real roll decides odd or even
      () => {
        const first = rollDie();
        const second = rollDie();
        const parity: Choice = (first + second) % 2 === 0 ? 'even' : 'odd';
        setDie1(first);
        setDie2(second);
        setResult(parity);
        setWon(parity === pick);
        setLastBet(stake);
        setHistory((prev) => [parity, ...prev].slice(0, HISTORY_LENGTH));
        onResult(parity === pick, stake);
      }
    );
  };

  // Text shown next to the result badge
  let message = choice ? `You picked ${choice.toUpperCase()}. Press Roll!` : 'Pick Odd or Even, then press Roll.';
  if (rolling) message = 'Rolling…';
  else if (won === true) message = `You win ${formatMoney(lastBet * PAYOUT.oddEven)}!`;
  else if (won === false) message = `You lose ${formatMoney(lastBet)}.`;

  // Why the Roll button is greyed out
  const hint = !choice ? 'Pick odd or even first' : betProblem;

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

      {/* ODD and EVEN buttons (only choose, they don't roll) */}
      <View style={styles.choiceRow}>
        {(['odd', 'even'] as const).map((option) => {
          const selected = option === choice;
          return (
            <TapButton
              key={option}
              onPress={() => setChoice(option)}
              disabled={rolling}
              accessibilityState={{ selected }}
              style={[styles.choiceButton, selected && styles.choiceSelected]}
              pressedStyle={styles.choicePressed}>
              <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>
                {option.toUpperCase()}
              </Text>
            </TapButton>
          );
        })}
      </View>

      {/* Nothing rolls until this is pressed */}
      <RollButton
        bet={bet}
        rolling={rolling}
        disabled={!choice || !canBet}
        hint={hint}
        onPress={play}
      />

      <Text style={styles.footnote}>Both dice together decide odd or even · pays 1:1</Text>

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
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Felt.gold,
  },
  choiceSelected: {
    backgroundColor: Felt.gold,
  },
  choicePressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  choiceText: {
    color: Felt.gold,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  choiceTextSelected: {
    color: Felt.ink,
  },
  footnote: {
    color: Felt.muted,
    fontSize: 12,
    marginTop: 10,
    textAlign: 'center',
    marginBottom: 20,
  },
});
