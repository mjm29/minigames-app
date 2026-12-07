import AsyncStorage from "@react-native-async-storage/async-storage";

import { WORDLE_WORDS } from "@/constants/wordleWords";

const WORDS_STORAGE_KEY = "wordle_words";
const GAME_STORAGE_KEY = "wordle_progress";

export interface SavedWordleGame {
  targetWord: string;
  guesses: string[];
  currentGuess: string;
  status: "playing" | "won" | "lost";
  message: string;
}

// Loads the 5-letter word list from local storage (or saves it the first time)
// and returns one random word.
export async function getRandomWord(): Promise<string> {
  let words = WORDLE_WORDS;

  try {
    const saved = await AsyncStorage.getItem(WORDS_STORAGE_KEY);
    if (saved) {
      words = JSON.parse(saved);
    } else {
      await AsyncStorage.setItem(WORDS_STORAGE_KEY, JSON.stringify(WORDLE_WORDS));
    }
  } catch {
    words = WORDLE_WORDS;
  }

  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}

// Loads saved game progress if it exists
export async function loadGame(): Promise<SavedWordleGame | null> {
  try {
    const saved = await AsyncStorage.getItem(GAME_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

// Saves current game progress so leaving the screen doesn't reset it
export async function saveGame(game: SavedWordleGame): Promise<void> {
  try {
    await AsyncStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(game));
  } catch {
    // Ignore storage write errors
  }
}
