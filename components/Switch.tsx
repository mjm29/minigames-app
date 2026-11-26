import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Felt } from '@/constants/BettingTheme';

type SwitchProps = {
  isSwitch: boolean;
  onSwitch: (value: boolean) => void;
};

// Toggle between the two games: Odd/Even (off) or Pick a Number (on).
export default function Switch({ isSwitch, onSwitch }: SwitchProps) {
  // The two choices: false = Odd/Even, true = Pick a Number
  const options = [
    { label: 'Odd / Even', value: false },
    { label: 'Pick a Number', value: true },
  ];

  return (
    <View style={styles.track}>
      {options.map((option) => {
        // The selected option gets the gold background
        const selected = option.value === isSwitch;
        return (
          <Pressable
            key={option.label}
            onPress={() => onSwitch(option.value)}
            style={[styles.segment, selected && styles.segmentSelected]}>
            <Text style={[styles.label, selected && styles.labelSelected]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 999,
    padding: 4,
    marginBottom: 20,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
  },
  segmentSelected: {
    backgroundColor: Felt.gold,
  },
  label: {
    color: Felt.mint,
    fontWeight: '600',
    fontSize: 15,
  },
  labelSelected: {
    color: Felt.ink,
    fontWeight: 'bold',
  },
});
