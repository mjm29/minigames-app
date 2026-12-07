import { StyleSheet, Text } from 'react-native';

import TapButton from '@/components/TapButton';
import { Felt } from '@/constants/BettingTheme';
import { formatMoney } from '@/constants/BettingRules';

type RollButtonProps = {
  bet: number;
  rolling: boolean;
  disabled: boolean;
  hint?: string; // shown under the button when it can't be pressed, e.g. "Pick odd or even first"
  onPress: () => void;
};

// The big ROLL button shared by both betting games. Nothing is rolled until this is pressed.
export default function RollButton({ bet, rolling, disabled, hint, onPress }: RollButtonProps) {
  const off = disabled || rolling;
  return (
    <>
      <TapButton
        onPress={onPress}
        disabled={off}
        accessibilityRole="button"
        accessibilityState={{ disabled: off, busy: rolling }}
        style={[styles.button, off && styles.buttonOff]}
        pressedStyle={styles.pressed}>
        <Text style={[styles.text, off && styles.textOff]}>
          {rolling ? 'ROLLING…' : `ROLL · BET ${formatMoney(bet)}`}
        </Text>
      </TapButton>
      {!rolling && disabled && hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    backgroundColor: Felt.gold,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 14,
    borderWidth: 2,
    borderColor: Felt.goldDark,
  },
  buttonOff: {
    backgroundColor: 'rgba(255, 213, 79, 0.25)',
    borderColor: 'transparent',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  text: {
    color: Felt.ink,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  textOff: {
    color: Felt.mint,
  },
  hint: {
    color: Felt.muted,
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
});
