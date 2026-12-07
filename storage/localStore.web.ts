// Local key-value storage for web, using the browser's localStorage.
// Same functions as localStore.ts so the rest of the app doesn't care which platform it's on.

// localStorage only exists in the browser (not during server rendering).
function browserStorage(): Storage | null {
  return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
}

// Read a saved value. Returns null if nothing is saved under this key.
export async function getItem(key: string): Promise<string | null> {
  return browserStorage()?.getItem(key) ?? null;
}

// Save a value under a key (replaces any old value).
export async function setItem(key: string, value: string): Promise<void> {
  browserStorage()?.setItem(key, value);
}

// Delete a saved value.
export async function removeItem(key: string): Promise<void> {
  browserStorage()?.removeItem(key);
}
