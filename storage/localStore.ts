import Storage from 'expo-sqlite/kv-store';

// Local key-value storage for iOS and Android.
// expo-sqlite's kv-store saves strings on the device and keeps them after the app closes.
// (On web, Metro loads localStore.web.ts instead.)

// Read a saved value. Returns null if nothing is saved under this key.
export async function getItem(key: string): Promise<string | null> {
  return Storage.getItem(key);
}

// Save a value under a key (replaces any old value).
export async function setItem(key: string, value: string): Promise<void> {
  await Storage.setItem(key, value);
}

// Delete a saved value.
export async function removeItem(key: string): Promise<void> {
  await Storage.removeItem(key);
}
