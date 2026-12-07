import { StyleSheet, Text, View } from 'react-native';

import { Felt } from '@/constants/BettingTheme';

// The die face is a 3x3 grid (spots 0-8). These are the spots that get a dot.
//  0 1 2
//  3 4 5
//  6 7 8
const DOTS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

type DiceProps = {
  value: number | null; // null = not rolled yet
};

// One die face
export default function Dice({ value }: DiceProps) {
  // Before the first roll, show a "?"
  if (value === null) {
    return (
      <View style={styles.die}>
        <Text style={styles.question}>?</Text>
      </View>
    );
  }

  // Draw the 9 spots and put a dot in the ones listed for this number
  return (
    <View style={[styles.die, styles.grid]}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((spot) => (
        <View key={spot} style={styles.cell}>
          {DOTS[value].includes(spot) && <View style={styles.dot} />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  die: {
    width: 150,
    height: 150,
    borderRadius: 16,
    backgroundColor: Felt.white,
    borderWidth: 3,
    borderColor: Felt.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  cell: {
    width: '33.33%',
    height: '33.33%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Felt.ink,
  },
  question: {
    color: Felt.muted,
    fontSize: 40,
    fontWeight: 'bold',
  },
});
