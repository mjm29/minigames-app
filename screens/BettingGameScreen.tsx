import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
//do use state so if clicked then even off or if pick a numebr than pick a number
import EvenOdd from '@/components/EvenOdd';
import CashOut from '@/components/CashOut';
import PickNumber from '@/components/PickNumber';
import Switch from '@/components/Switch';
import { Felt } from '@/constants/BettingTheme';

export default function BettingGameScreen() {
  // Used by the Back button to go to the previous screen
  const router = useRouter();
  // Which game is shown (false = Odd/Even, true = Pick a Number)
  const [isSwitch, setisSwitch] = useState(false);
  //user money balance
  const [money, setMoney] = useState(1000);
  //users highscore
  const [maxScore, setMaxScore] = useState(1000);
  // Check whether the player has cashed out
  const [isCashedOut, setIsCashedOut] = useState(false);
  const [lose, setLose] = useState(false);

  // Cash out and end the current game
  //got from ai cashout and startnew game because I couldnt figure out how to do it
  const cashOut = () => {
    setIsCashedOut(true);
  };
  
  // Start a new game. resets parent states
  const startNewGame = () => {
    setMoney(1000);
    setIsCashedOut(false);
    setLose(false);
  };

  //if switch is true then pick number component will be displayed, otherwise even odd component is displayed
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Header: back button, title and subtitle */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backButton}>
            <Text style={styles.backText}>‹ Back</Text>
          </Pressable>
          <View style={styles.headerRow}>
            <View style={{flexDirection: 'column'}}>
              <Text style={styles.title}>Lucky Games</Text>
              <Text style={styles.subtitle}>Roll the dice or pick your lucky number</Text>
            </View>
            {!isSwitch && (
              <Text style={styles.maxScore}>
                🏆Max Score: ${maxScore}
              </Text>
            )}
          </View>
        </View>

        {/* Toggle between the two games */}
        <Switch onSwitch={setisSwitch} isSwitch={isSwitch} />
        {!isSwitch && (
          <View style={{flexDirection: "row", gap:15}}>
            <View style={styles.moneyContainer}>
              <Text style={styles.money}>
                🪙 Current Earnings: ${money}
              </Text>
            </View>
            <View>
              <CashOut onAccept={cashOut}/>
            </View>
          </View>
        )};
        {/* Show the selected game */}
        {isSwitch ? <PickNumber /> : <EvenOdd isCashedOut = {isCashedOut} money={money} setMoney={setMoney} maxScore={maxScore} setMaxScore={setMaxScore} newGame={startNewGame} lose={lose} setLose={setLose}/>}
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
  money: {
    color: "white",
  },
  moneyContainer: {
    padding:20,
    backgroundColor: "#B8860B",
    marginBottom: 20,
    borderRadius:10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  maxScore: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
    backgroundColor: '#B8860B',
    padding: 10,
    borderRadius: 10,
  },
});

//used AI for help in error checking, useState, and design inspiration
