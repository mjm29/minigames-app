import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import TapButton from '@/components/TapButton';
import { MAX_NAME_LENGTH } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';

type PlayerBarProps = {
  name: string;
  onChangePlayer: (name: string) => void;
};

// Shows who is playing. Typing a new name makes a new player;
// typing a name that already played switches back to them.
export default function PlayerBar({ name, onChangePlayer }: PlayerBarProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');

  const startEditing = () => {
    setDraft(name);
    setEditing(true);
  };

  const save = () => {
    if (draft.trim()) onChangePlayer(draft);
    setEditing(false);
  };

  if (editing) {
    return (
      <View style={styles.bar}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={save}
          autoFocus
          maxLength={MAX_NAME_LENGTH}
          placeholder="Player name"
          placeholderTextColor={Felt.muted}
          accessibilityLabel="Player name"
          returnKeyType="done"
          style={styles.input}
        />
        <TapButton onPress={save} style={styles.saveButton} pressedStyle={styles.pressed}>
          <Text style={styles.saveText}>Play</Text>
        </TapButton>
        <TapButton onPress={() => setEditing(false)} hitSlop={8} pressedStyle={styles.pressed}>
          <Text style={styles.linkText}>Cancel</Text>
        </TapButton>
      </View>
    );
  }

  return (
    <View style={styles.bar}>
      <Text style={styles.label}>Playing as</Text>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      <TapButton onPress={startEditing} hitSlop={8} pressedStyle={styles.pressed}>
        <Text style={styles.linkText}>Change</Text>
      </TapButton>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
    minHeight: 40,
  },
  label: {
    color: Felt.muted,
    fontSize: 14,
  },
  name: {
    flex: 1,
    color: Felt.white,
    fontSize: 17,
    fontWeight: 'bold',
  },
  linkText: {
    color: Felt.gold,
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    color: Felt.white,
    fontSize: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Felt.cardBorder,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  saveButton: {
    backgroundColor: Felt.gold,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  saveText: {
    color: Felt.ink,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.75,
  },
});
