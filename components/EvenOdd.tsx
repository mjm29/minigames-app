import { useState, Dispatch, SetStateAction} from 'react';
import { StyleSheet, Text, View, ActivityIndicator} from 'react-native';
import { Felt } from '@/constants/BettingTheme';
import Dice from '@/components/Dice';
import TapButton from '@/components/TapButton';
import BettingAmount from '@/components/BettingAmount';
import PlayAgain from '@/components/PlayAgain';

type Choice = 'odd' | 'even';

// Returns a random whole number from 1 to 6 (one die).
function rollDie(): number {
  return Math.floor(Math.random() * 6) + 1;
}

type EvenOddProps = {
  money: number;
  //dispatch got from ai
  //Dispatch describes a function that receives something and performs an update. setMoney is the function and lets say 1500 is the value being passed to it to update state
  //SetStateAction tells ts what kind of values the setter can accept
  setMoney: Dispatch<SetStateAction<number>>; //tells ts that setMoney is a react state setter that updates a number
  maxScore: number;
  setMaxScore: Dispatch<SetStateAction<number>>;
  isCashedOut: boolean;
  newGame: () => void;
  lose: boolean;
  setLose: Dispatch<SetStateAction<boolean>>;
};

// Dice Odd/Even: pick odd or even, then two dice are rolled.
// If both dice added together match your pick, you win.
export default function EvenOdd({money, setMoney, maxScore, setMaxScore, isCashedOut, newGame, lose, setLose}: EvenOddProps) {
  // What each die shows (null = not rolled yet)
  const [die1, setDie1] = useState<number | null>(null);
  const [die2, setDie2] = useState<number | null>(null);
  // Last result (odd/even) and whether the player won
  const [result, setResult] = useState<Choice | null>(null);
  const [won, setWon] = useState<boolean | null>(null);
  const [showDice, setShowDice] = useState(false);
  const [diceLoading, setDiceLoading] = useState(false);
  const [bet, setBet] = useState('');
  const [oldBet, setOldBet] = useState(''); //saves old bet for message
  const [error, setError] = useState('');
  //changes button color
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);

  //resets child states. had to get resetgame from ai, because everytime i reset the game old information would show up and I didn't know how to fix it
  const resetGame = () => {
    newGame();

    setShowDice(false);
    setWon(null);
    setResult(null);
    setDie1(null);
    setDie2(null);
    setOldBet('');
    setBet('');
    setError('');
    setSelectedChoice(null);
  };

  // Runs when the player taps ODD or EVEN
  const play = (choice: Choice) => {

    //checks if bet is empty
    if (bet.trim() === ''){
      setError('Must place a betting amount first');
      return;
    }

    const betAmount = Number(bet);

    //checks before rolling the dice
    if(money === 0) {
      setLose(true);
      return;
    }

    //checks if bet is greater than money of user
    if(betAmount > money) {
      setError('Bet exceeds the amount of money you have. Lower the bet');
      return;
    } else if (betAmount < 0) { //checks if bet is a negative number
      setError('Bet cannot be a negative number. Enter a positive one');
      return;
    } else if (betAmount === 0) {
      setError('Bet cannot be 0. Enter another number');
      return;
    } else if (Number.isNaN(betAmount)) {
      setError('Bet must be a valid number');
      return;
    } else {
      setError('');
    }

    setShowDice(false);
    setDiceLoading(true);
    setOldBet(bet); //only changes when the user makes a valid bet and start another round. bet changes whenever the player edits the betting input

    setTimeout(() => {
      // Roll two dice and check if their sum is odd or even
      const first = rollDie();
      const second = rollDie();
      const parity: Choice = (first + second) % 2 === 0 ? 'even' : 'odd';

      // Calculate the new balance
      const newMoney = parity === choice
        ? money + betAmount
        : money - betAmount;

      // Update current score
      setMoney(newMoney);

      // Lose during the round
      if (newMoney === 0) {
        setLose(true);
      }

      // Update high score if current score exceeds it
      if (newMoney > maxScore) {
        setMaxScore(newMoney);
      }

      // Show the dice and save the result
      setDie1(first);
      setDie2(second);
      setResult(parity);
      setWon(parity === choice);
  
      setDiceLoading(false);
      setShowDice(true);

    }, 1500);
  };

  // Text shown next to the result badge
  let message = 'Pick Odd or Even to roll the dice.';

  if (won === true)message = `You won $${oldBet}!`;
  if (won === false) message = `You lost $${oldBet}`;

  return (
    <>
      <View style={styles.container}>
        <View style={styles.card}>
          {/* The two dice */}
          {diceLoading ? (
              <ActivityIndicator size="large" color={Felt.gold} style={{marginBottom: 20}}/>
          ) : lose ? (
            <View style={styles.box}>
              <Text style={{color: "red", fontSize: 30, fontWeight:"bold"}}>You're out of money</Text>
              <Text style={{color: "red", fontSize:20}}>Thank you for playing!</Text>
              <PlayAgain newGame={resetGame}/>
            </View>
          ) : isCashedOut? (
            <View style={[styles.box, {gap:5}]}>
              <Text style={styles.largeText}>You have Cashed Out</Text>
              <Text style={styles.mediumText}>Your earnings: <Text style={{color: "#FFC000", fontWeight: "bold"}}>${money}</Text></Text>
              <PlayAgain newGame={resetGame}/>
            </View>
          ) : showDice ? (
              <View style={styles.diceRow}>
                  <Dice value={die1} />
                  <Dice value={die2} />
              </View>
          ) : (
            <View style={styles.box}>
              <Text style={{color: "white", fontSize: 30}}>Enter Your Bet & Roll!</Text>
            </View>
          )}

        {/* Result badge (ODD/EVEN) and win/lose message */}
        {!lose && !isCashedOut && showDice && (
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
              ]}
            >
              {message}
            </Text>
          </View>
        )}

        {/* ODD and EVEN buttons */}
        <View style={styles.choiceRow}>
          {(['odd', 'even'] as const).map((choice) => (
            <TapButton
              key={choice}
              onPress={() => {play(choice); setSelectedChoice(choice);}}
              style={[styles.choiceButton, selectedChoice === choice && styles.choiceSelected]}
              pressedStyle={styles.choicePressed}>
              <Text style={styles.choiceText}>{choice.toUpperCase()}</Text>
            </TapButton>
          ))}
        </View>

        <Text style={styles.footnote}>Both dice together decide odd or even</Text>
      </View>
    </View>
    
   <BettingAmount error={error} money={money} bet={bet} setBet={setBet}/>
   </>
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
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'stretch',
    marginBottom: 20,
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
    color: Felt.mint,
    fontSize: 15,
  },
  messageWin: {
    color: Felt.gold,
    fontWeight: 'bold',
  },
  messageLose: {
    color: "red",
  },
  choiceRow: {
    flexDirection: 'row',
    gap: 14,
    width: '100%',
  },
  choiceButton: {
    flex: 1,
    backgroundColor: Felt.gold,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Felt.gold,
  },
  choicePressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  choiceText: {
    color: Felt.ink,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  footnote: {
    color: Felt.muted,
    fontSize: 12,
    marginTop: 20,
    textAlign: 'center',
    marginBottom: 10,
  },
  choiceSelected: {
    backgroundColor: '#D4A900',
    borderColor: '#D4A900',
  },
  box: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: 200
  },
  largeText: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold"
  }, 
  mediumText: {
    color: "white",
    fontSize: 15,
  },
});
