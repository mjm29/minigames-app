import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
//do use state so if clicked then even off or if pick a numebr than pick a number
import EvenOdd from '@/components/EvenOdd';
import PickNumber from '@/components/PickNumber';
import Switch from '@/components/Switch';
import { Felt } from '@/constants/BettingTheme';

export default function BettingGameScreen() {
  // Used by the Back button to go to the previous screen
  const router = useRouter();
  // Which game is shown (false = Odd/Even, true = Pick a Number)
  const [isSwitch, setisSwitch] = useState(false);

  //if switch is true then pick number component will be displayed, otherwise even odd component is displayed
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Header: back button, title and subtitle */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backButton}>
            <Text style={styles.backText}>‹ Back</Text>
          </Pressable>
          <Text style={styles.title}>Lucky Games</Text>
          <Text style={styles.subtitle}>Roll the dice or pick your lucky number</Text>
        </View>

        {/* Toggle between the two games */}
        <Switch onSwitch={setisSwitch} isSwitch={isSwitch} />

        {/* Show the selected game */}
        {isSwitch ? <PickNumber /> : <EvenOdd />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Felt.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    marginBottom: 16,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  backText: {
    color: Felt.mint,
    fontSize: 16,
  },
  title: {
    color: Felt.white,
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: Felt.muted,
    fontSize: 14,
    marginTop: 2,
  },
});

//used AI for help in error checking, useState, and design inspiration
