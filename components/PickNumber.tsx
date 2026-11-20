import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import TapButton from '@/components/TapButton';
import { Felt } from '@/constants/BettingTheme';

const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Returns a random whole number from 1 to 10.
function rollNumber(): number {
  return Math.floor(Math.random() * 10) + 1;
}

// Pick a number 1-10. If the random number matches your pick, you win.
export default function PickNumber() {
  // The number the player picked and the number rolled (null = not played yet)
  const [picked, setPicked] = useState<number | null>(null);
  const [rolled, setRolled] = useState<number | null>(null);

  // Runs when the player taps a number
  const play = (pick: number) => {
    setPicked(pick);
    setRolled(rollNumber());
  };

  // Message under the numbers
  let message = 'Pick a number from 1 to 10.';
  if (rolled !== null && rolled === picked) message = `Rolled ${rolled}. You win!`;
  if (rolled !== null && rolled !== picked) message = `Rolled ${rolled}, you picked ${picked}. You lose.`;
  const won = rolled !== null && rolled === picked;

  return (
    <View style={styles.card}>
      <Text style={styles.sectionLabel}>CHOOSE YOUR NUMBER</Text>

      {/* Number buttons 1-10 (picked = light gold, rolled = solid gold) */}
      <View style={styles.grid}>
        {NUMBERS.map((n) => {
          const isRolled = n === rolled;
          const isPicked = n === picked;
          return (
            <TapButton
              key={n}
              onPress={() => play(n)}
              style={[styles.number, isPicked && styles.numberPicked, isRolled && styles.numberRolled]}
              pressedStyle={styles.numberPressed}>
              <Text style={[styles.numberText, isRolled && styles.numberTextRolled]}>{n}</Text>
            </TapButton>
          );
        })}
      </View>

      {/* Win/lose message */}
      <Text style={[styles.message, won && styles.messageWin]}>{message}</Text>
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
});
