import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
//do use state so if clicked then even off or if pick a numebr than pick a number
import BetPanel from '@/components/BetPanel';
import CashOut from '@/components/CashOut';
import EvenOdd from '@/components/EvenOdd';
import Leaderboard from '@/components/Leaderboard';
import PickNumber from '@/components/PickNumber';
import PlayerBar from '@/components/PlayerBar';
import Scoreboard from '@/components/Scoreboard';
import Switch from '@/components/Switch';
import { formatMoney, STARTING_BALANCE, type BettingGame } from '@/constants/BettingRules';
import { Felt } from '@/constants/BettingTheme';
import { useBetting } from '@/hooks/useBetting';

export default function BettingGameScreen() {
  // Used by the Back button to go to the previous screen
  const router = useRouter();
  // Which game is shown (false = Odd/Even, true = Pick a Number)
  const [isSwitch, setisSwitch] = useState(false);
  // Players, money and scores, saved to local storage so they stay after closing the app
  const { loaded, player, leaderboard, settleBet, refill, cashOut, resetCurrentPlayer, changePlayer } =
    useBetting();
  // Balance the player cashed out with (null = still playing)
  const [cashedOut, setCashedOut] = useState<number | null>(null);
  // What's typed in the bet box (kept as text so the box can be empty while typing)
  const [betText, setBetText] = useState('10');

  const activeGame: BettingGame = isSwitch ? 'pickNumber' : 'oddEven';
  const bet = Number.parseInt(betText, 10) || 0;

  // Why the current bet can't be placed (undefined = it's fine)
  let betProblem: string | undefined;
  if (!loaded) betProblem = 'Loading your money…';
  else if (player.balance < 1) betProblem = 'Refill your balance to keep playing';
  else if (bet < 1) betProblem = 'Enter how much you want to bet';
  else if (bet > player.balance) betProblem = `You only have ${formatMoney(player.balance)}`;
  const canBet = betProblem === undefined;
  // Cashing out only makes sense once the balance has moved from the starting money
  const canCashOut = loaded && cashedOut === null && player.balance >= 1 && player.balance !== STARTING_BALANCE;

  // Pays out a finished round to the player who started it
  const currentId = player.id;
  const handleResult = (game: BettingGame) => (won: boolean, stake: number) =>
    settleBet(currentId, game, stake, won);

  //if switch is true then pick number component will be displayed, otherwise even odd component is displayed
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">
        {/* Header: back button, title and subtitle */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backButton}>
            <Text style={styles.backText}>‹ Back</Text>
          </Pressable>
          <Text style={styles.title}>Lucky Games</Text>
          <Text style={styles.subtitle}>Roll the dice or pick your lucky number</Text>
        </View>

        {/* Who is playing (each name has its own money and scores) */}
        <PlayerBar
          name={player.name}
          onChangePlayer={(name) => {
            setCashedOut(null);
            changePlayer(name);
          }}
        />

        {/* Toggle between the two games */}
        <Switch onSwitch={setisSwitch} isSwitch={isSwitch} />

        {/* Balance and how much to bet */}
        <BetPanel
          balance={player.balance}
          bestBalance={player.bestBalance}
          canCashOut={canCashOut}
          onCashOut={() => setCashedOut(cashOut())}
          betText={betText}
          onChangeBet={setBetText}
          problem={loaded && player.balance >= 1 ? betProblem : undefined}
          onRefill={refill}
        />

        {/* After cashing out show the summary, otherwise the selected game (each has its own ROLL button) */}
        {cashedOut !== null ? (
          <CashOut
            amount={cashedOut}
            bestBalance={player.bestBalance}
            onPlayAgain={() => setCashedOut(null)}
          />
        ) : isSwitch ? (
          <PickNumber
            bet={bet}
            canBet={canBet}
            betProblem={betProblem}
            onResult={handleResult('pickNumber')}
          />
        ) : (
          <EvenOdd bet={bet} canBet={canBet} betProblem={betProblem} onResult={handleResult('oddEven')} />
        )}

        {/* This player's money won and wins/losses (the game being played is highlighted) */}
        <Scoreboard
          player={player}
          loaded={loaded}
          activeGame={activeGame}
          onReset={resetCurrentPlayer}
        />

        {/* Top 10 players by money won */}
        <Leaderboard players={leaderboard} currentPlayerId={player.id} />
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
