import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import RollButton from '@/components/RollButton';
import TapButton from '@/components/TapButton';
import { formatMoney, PAYOUT } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';
import { useRollAnimation } from '@/hooks/useRollAnimation';

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Returns a random whole number from 1 to 10.
function rollNumber(): number {
  return Math.floor(Math.random() * 10) + 1;
}

type PickNumberProps = {
  bet: number; // how much the player is betting this round
  canBet: boolean; // false if the bet is empty or more than the balance
  betProblem?: string; // why they can't bet (shown under the Roll button)
  onResult: (won: boolean, bet: number) => void; // called once the roll stops
};

// Pick a number 1-10, then press ROLL. If the random number matches your pick,
// you win 9x your bet.
export default function PickNumber({ bet, canBet, betProblem, onResult }: PickNumberProps) {
  // The number the player picked and the number rolled (null = not yet)
  const [picked, setPicked] = useState<number | null>(null);
  const [rolled, setRolled] = useState<number | null>(null);
  // Whether the last finished roll won, and what was bet on it
  const [won, setWon] = useState<boolean | null>(null);
  const [lastBet, setLastBet] = useState(0);
  const { rolling, roll } = useRollAnimation();

  // Tapping a number only picks it (and clears the last result)
  const pick = (n: number) => {
    setPicked(n);
    setRolled(null);
    setWon(null);
  };

  // Runs when the player presses ROLL
  const play = () => {
    if (picked === null || !canBet || rolling) return;
    // Remember the pick and bet now, so changing them mid-roll doesn't matter
    const guess = picked;
    const stake = bet;
    setWon(null);

    roll(
      // While rolling: flash random numbers
      () => setRolled(rollNumber()),
      // When it stops: the real roll
      () => {
        const result = rollNumber();
        setRolled(result);
        setWon(result === guess);
        setLastBet(stake);
        onResult(result === guess, stake);
      }
    );
  };

  // Message under the numbers
  let message = picked === null ? 'Pick a number from 1 to 10.' : `You picked ${picked}. Press Roll!`;
  if (rolling) message = 'Rolling…';
  else if (won === true) message = `Rolled ${rolled}. You win ${formatMoney(lastBet * PAYOUT.pickNumber)}!`;
  else if (won === false) message = `Rolled ${rolled}, you picked ${picked}. You lose ${formatMoney(lastBet)}.`;

  // Why the Roll button is greyed out
  const hint = picked === null ? 'Pick a number first' : betProblem;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionLabel}>CHOOSE YOUR NUMBER</Text>

        {/* Number buttons 1-10 (picked = outlined white, rolled = solid gold) */}
        <View style={styles.grid}>
          {NUMBERS.map((n) => {
            const isRolled = n === rolled;
            const isPicked = n === picked;
            return (
              <TapButton
                key={n}
                onPress={() => pick(n)}
                disabled={rolling}
                accessibilityState={{ selected: isPicked }}
                style={[styles.number, isPicked && styles.numberPicked, isRolled && styles.numberRolled]}
                pressedStyle={styles.numberPressed}>
                <Text style={[styles.numberText, isRolled && styles.numberTextRolled]}>{n}</Text>
              </TapButton>
            );
          })}
        </View>

        {/* Win/lose message */}
        <Text style={[styles.message, won === true && styles.messageWin]}>{message}</Text>
      </View>

      {/* Nothing rolls until this is pressed */}
      <RollButton
        bet={bet}
        rolling={rolling}
        disabled={picked === null || !canBet}
        hint={hint}
        onPress={play}
      />

      <Text style={styles.footnote}>Match the number to win · pays 9:1</Text>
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
  },
  sectionLabel: {
    color: Felt.muted,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    maxWidth: 320,
  },
  number: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: Felt.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberPicked: {
    backgroundColor: 'rgba(255, 213, 79, 0.2)',
    borderColor: Felt.white,
    borderWidth: 3,
  },
  numberRolled: {
    backgroundColor: Felt.gold,
  },
  numberPressed: {
    transform: [{ scale: 0.94 }],
  },
  numberText: {
    color: Felt.gold,
    fontSize: 20,
    fontWeight: 'bold',
  },
  numberTextRolled: {
    color: Felt.ink,
  },
  message: {
    color: Felt.mint,
    fontSize: 15,
    marginTop: 16,
    textAlign: 'center',
  },
  messageWin: {
    color: Felt.gold,
    fontWeight: 'bold',
  },
  footnote: {
    color: Felt.muted,
    fontSize: 12,
    marginTop: 10,
    textAlign: 'center',
    marginBottom: 20,
  },
});
