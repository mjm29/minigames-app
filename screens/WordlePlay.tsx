import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { WordleColors } from "@/constants/WordleTheme";
import { getRandomWord, loadGame, saveGame } from "@/utils/wordleStorage";

const WORD_LENGTH = 5;
const MAX_ATTEMPTS = 6;

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

type LetterState = "empty" | "filled" | "correct" | "present" | "absent";
type GameStatus = "playing" | "won" | "lost";

// Checks each letter in a guess against the target word (green, yellow, or gray)
function evaluateGuess(guess: string, target: string): LetterState[] {
  const result: LetterState[] = Array(WORD_LENGTH).fill("absent");
  const remaining: Record<string, number> = {};

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === target[i]) {
      result[i] = "correct";
    } else {
      const ch = target[i];
      remaining[ch] = (remaining[ch] || 0) + 1;
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === "correct") continue;
    const ch = guess[i];
    if (remaining[ch] > 0) {
      result[i] = "present";
      remaining[ch] -= 1;
    }
  }

  return result;
}

// Finds the best color for each keyboard letter based on past guesses
function getKeyboardStates(guesses: string[], target: string) {
  const priority: Record<LetterState, number> = {
    empty: 0,
    filled: 0,
    absent: 1,
    present: 2,
    correct: 3,
  };
  const states: Record<string, LetterState> = {};

  for (const guess of guesses) {
    const colors = evaluateGuess(guess, target);
    for (let i = 0; i < WORD_LENGTH; i++) {
      const letter = guess[i];
      const next = colors[i];
      const current = states[letter] || "empty";
      if (priority[next] > priority[current]) {
        states[letter] = next;
      }
    }
  }

  return states;
}

export default function WordlePlay() {
  const router = useRouter();

  const [targetWord, setTargetWord] = useState("");
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [status, setStatus] = useState<GameStatus>("playing");
  const [message, setMessage] = useState("");

  // Pick a random 5-letter word from local storage and save the fresh game
  const startNewGame = async () => {
    const word = (await getRandomWord()).toUpperCase();
    setTargetWord(word);
    setGuesses([]);
    setCurrentGuess("");
    setStatus("playing");
    setMessage("");
    saveGame({
      targetWord: word,
      guesses: [],
      currentGuess: "",
      status: "playing",
      message: "",
    });
  };

  // Restore saved progress when returning to the screen, or start a new game
  useEffect(() => {
    const init = async () => {
      const saved = await loadGame();
      if (saved && saved.targetWord) {
        setTargetWord(saved.targetWord);
        setGuesses(saved.guesses);
        setCurrentGuess(saved.currentGuess || "");
        setStatus(saved.status);
        setMessage(saved.message || "");
      } else {
        await startNewGame();
      }
    };
    init();
  }, []);

  // Save progress whenever the board or current typed letters change
  useEffect(() => {
    if (!targetWord) return;
    saveGame({ targetWord, guesses, currentGuess, status, message });
  }, [targetWord, guesses, currentGuess, status, message]);

  // Go back to the Wordle home screen
  const handleBackToHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/game/wordle");
    }
  };

  // Handle taps on the on-screen keyboard
  const handleKeyPress = (key: string) => {
    if (status !== "playing" || !targetWord) return;

    if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1));
      setMessage("");
      return;
    }

    if (key === "ENTER") {
      if (currentGuess.length < WORD_LENGTH) {
        setMessage("Not enough letters");
        return;
      }

      const nextGuesses = [...guesses, currentGuess];
      setGuesses(nextGuesses);
      setCurrentGuess("");

      if (currentGuess === targetWord) {
        setStatus("won");
        setMessage(`You got it in ${nextGuesses.length}/${MAX_ATTEMPTS}!`);
      } else if (nextGuesses.length >= MAX_ATTEMPTS) {
        setStatus("lost");
        setMessage(`Word was ${targetWord}`);
      } else {
        setMessage("");
      }
      return;
    }

    if (currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((prev) => prev + key);
      setMessage("");
    }
  };

  const keyStates = targetWord ? getKeyboardStates(guesses, targetWord) : {};

  const getTileColor = (state: LetterState) => {
    if (state === "correct") {
      return {
        backgroundColor: WordleColors.correct,
        borderColor: WordleColors.correct,
      };
    }
    if (state === "present") {
      return {
        backgroundColor: WordleColors.present,
        borderColor: WordleColors.present,
      };
    }
    if (state === "absent") {
      return {
        backgroundColor: WordleColors.absent,
        borderColor: WordleColors.absent,
      };
    }
    if (state === "filled") {
      return {
        backgroundColor: WordleColors.background,
        borderColor: WordleColors.tileActiveBorder,
      };
    }
    return {
      backgroundColor: WordleColors.background,
      borderColor: WordleColors.tileEmptyBorder,
    };
  };

  // Updates each keyboard key color after guesses: green = correct, yellow = close, dark = not in word
  const getKeyColor = (key: string) => {
    const state = keyStates[key];
    if (state === "correct") return WordleColors.correct;
    if (state === "present") return WordleColors.present;
    if (state === "absent") return WordleColors.keyAbsent;
    return WordleColors.keyBackground;
  };

  const getKeyTextColor = (key: string) => {
    const state = keyStates[key];
    if (state === "correct" || state === "present") {
      return WordleColors.keyActiveText;
    }
    if (state === "absent") return WordleColors.keyAbsentText;
    return WordleColors.keyText;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      <StatusBar style="light" />

      {/* Top nav bar: 3-line menu icon on the left and WORDLE in the center */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBackToHome}
          hitSlop={10}
          style={styles.menuButton}
        >
          <Ionicons name="menu" size={26} color={WordleColors.iconColor} />
        </Pressable>
        <Text style={styles.headerTitle}>WORDLE</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* 6x5 Wordle board */}
      <View style={styles.boardContainer}>
        <View style={styles.board}>
          {Array.from({ length: MAX_ATTEMPTS }).map((_, rowIndex) => {
            const isSubmitted = rowIndex < guesses.length;
            const isCurrent = rowIndex === guesses.length && status === "playing";
            const rowWord = isSubmitted
              ? guesses[rowIndex]
              : isCurrent
                ? currentGuess
                : "";
            const rowColors = isSubmitted
              ? evaluateGuess(rowWord, targetWord)
              : [];

            return (
              <View key={rowIndex} style={styles.boardRow}>
                {Array.from({ length: WORD_LENGTH }).map((__, colIndex) => {
                  const letter = rowWord[colIndex] || "";
                  const state: LetterState = isSubmitted
                    ? rowColors[colIndex]
                    : letter
                      ? "filled"
                      : "empty";

                  return (
                    <View
                      key={colIndex}
                      style={[styles.tile, getTileColor(state)]}
                    >
                      <Text style={styles.tileText}>{letter}</Text>
                    </View>
                  );
                })}
              </View>
            );
          })}
        </View>
      </View>

      {/* Status message and New Word button */}
      {message ? (
        <View style={styles.messageRow}>
          <Text style={styles.messageText}>{message}</Text>
          {status !== "playing" ? (
            <Pressable onPress={startNewGame} style={styles.newWordButton}>
              <Text style={styles.newWordText}>NEW WORD</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {/* On-screen QWERTY keyboard */}
      <View style={styles.keyboard}>
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <View
            key={rowIndex}
            style={[
              styles.keyboardRow,
              rowIndex === 1 && styles.keyboardMiddleRow,
            ]}
          >
            {row.map((key) => {
              const isAction = key === "ENTER" || key === "BACKSPACE";
              return (
                <TouchableOpacity
                  key={key}
                  activeOpacity={0.7}
                  onPress={() => handleKeyPress(key)}
                  style={[
                    styles.key,
                    isAction ? styles.actionKey : styles.letterKey,
                    { backgroundColor: getKeyColor(key) },
                  ]}
                >
                  {key === "BACKSPACE" ? (
                    <Ionicons
                      name="backspace-outline"
                      size={26}
                      color={WordleColors.keyText}
                    />
                  ) : (
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.keyText,
                        { color: getKeyTextColor(key) },
                        key === "ENTER" && styles.enterText,
                      ]}
                    >
                      {key}
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: WordleColors.background,
  },
  header: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: WordleColors.headerBorder,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  headerTitle: {
    color: WordleColors.titleText,
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 3,
  },
  headerSpacer: {
    width: 40,
  },
  boardContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  board: {
    gap: 6,
  },
  boardRow: {
    flexDirection: "row",
    gap: 6,
  },
  tile: {
    width: 56,
    height: 56,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  tileText: {
    color: WordleColors.tileText,
    fontSize: 28,
    fontWeight: "bold",
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 12,
  },
  messageText: {
    color: WordleColors.titleText,
    fontSize: 15,
    fontWeight: "bold",
  },
  newWordButton: {
    backgroundColor: WordleColors.correct,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  newWordText: {
    color: WordleColors.keyText,
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  keyboard: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingHorizontal: 4,
    paddingTop: 6,
    paddingBottom: 16,
  },
  keyboardRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 8,
  },
  keyboardMiddleRow: {
    width: "90%",
    alignSelf: "center",
  },
  key: {
    height: 68,
    marginHorizontal: 2.5,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  letterKey: {
    flex: 1,
  },
  actionKey: {
    flex: 1.5,
  },
  keyText: {
    color: WordleColors.keyText,
    fontSize: 18,
    fontWeight: "700",
    includeFontPadding: false,
  },
  enterText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
