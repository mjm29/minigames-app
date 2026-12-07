import AsyncStorage from "@react-native-async-storage/async-storage";

import { WORDLE_WORDS } from "@/constants/wordleWords";

const WORDS_STORAGE_KEY = "wordle_words";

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
